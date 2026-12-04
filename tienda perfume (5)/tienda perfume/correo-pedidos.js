const path = require("node:path");
const { mkdirSync } = require("node:fs");

const minuto = 60_000;
const idOrdenValido = /^ORD[A-Z0-9]{6,61}$/;
const formatoEmail = /^[^\s@,<>;:"\\]+@[^\s@,<>;:"\\]+\.[^\s@,<>;:"\\]+$/;
const moneda = new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN" });

function iniciarCorreosPedidos() {
    const { SMTP_HOST, SMTP_USER, SMTP_PASS, SMTP_FROM } = process.env;
    const funcionesInactivas = { registrar() {}, confirmar() {} };

    if (![SMTP_HOST, SMTP_USER, SMTP_PASS, SMTP_FROM].every(Boolean)) {
        console.warn("Correo de pedidos desactivado. Configura SMTP en .env.");
        return funcionesInactivas;
    }

    let db;
    let transporte;
    try {
        const { DatabaseSync } = require("node:sqlite");
        const nodemailer = require("nodemailer");
        const puerto = Number(process.env.SMTP_PORT || 465);

        if (!Number.isInteger(puerto) || puerto < 1 || puerto > 65535 || !formatoEmail.test(SMTP_FROM)) {
            throw new Error("Configuración SMTP inválida.");
        }

        const carpeta = path.resolve(process.env.MAIL_DATA_DIR || path.join(__dirname, ".datos-correo"));
        mkdirSync(carpeta, { recursive: true, mode: 0o700 });
        db = new DatabaseSync(path.join(carpeta, "pedidos.sqlite"));
        db.exec(`
            PRAGMA busy_timeout = 3000;
            CREATE TABLE IF NOT EXISTS correos_pedido (
                referencia TEXT PRIMARY KEY,
                pedido TEXT,
                orden_id TEXT UNIQUE,
                intentos INTEGER NOT NULL DEFAULT 0,
                siguiente INTEGER NOT NULL DEFAULT 0,
                enviado INTEGER NOT NULL DEFAULT 0
            );
        `);
        transporte = nodemailer.createTransport({
            host: SMTP_HOST,
            port: puerto,
            secure: puerto === 465,
            requireTLS: puerto !== 465,
            auth: { user: SMTP_USER, pass: SMTP_PASS },
            connectionTimeout: 10_000,
            greetingTimeout: 10_000,
            socketTimeout: 25_000
        });
    } catch {
        db?.close();
        console.error("No se inició el correo de pedidos. Revisa Node, Nodemailer, la carpeta de datos y la configuración SMTP.");
        return funcionesInactivas;
    }

    const guardar = db.prepare("INSERT INTO correos_pedido (referencia, pedido) VALUES (?, ?) ON CONFLICT(referencia) DO NOTHING");
    const buscar = db.prepare("SELECT pedido FROM correos_pedido WHERE referencia = ? AND enviado = 0");
    const programar = db.prepare("UPDATE correos_pedido SET orden_id = ? WHERE referencia = ? AND enviado = 0 AND orden_id IS NULL");
    const buscarDisponible = db.prepare(`
    SELECT referencia, pedido, orden_id, intentos
    FROM correos_pedido
    WHERE orden_id IS NOT NULL AND enviado = 0 AND siguiente <= ?
    ORDER BY siguiente, referencia LIMIT 1
    `);

const reservar = db.prepare(`
    UPDATE correos_pedido SET intentos = ?, siguiente = ? WHERE referencia = ?
`);

function tomarPedido(ahora) {
    db.exec("BEGIN IMMEDIATE");
    try {
        const pedido = buscarDisponible.get(ahora);
        if (pedido) {
            pedido.intentos += 1;
            reservar.run(pedido.intentos, ahora + 5 * minuto, pedido.referencia);
        }
        db.exec("COMMIT");
        return pedido;
    } catch (error) {
        db.exec("ROLLBACK");
        throw error;
    }
}
    const guardarEnvio = db.prepare("UPDATE correos_pedido SET enviado = 1, pedido = NULL WHERE referencia = ? AND intentos = ?");
    const reprogramar = db.prepare("UPDATE correos_pedido SET siguiente = ? WHERE referencia = ? AND intentos = ?");
    const remitente = { name: "3 Hermanos Decants", address: SMTP_FROM };
    let procesando = false;

    async function procesar() {
        if (procesando) return;
        procesando = true;
        let registro;
        try {
            registro = tomarPedido(Date.now());
            if (!registro) return;
            const pedido = JSON.parse(registro.pedido);
            const productos = pedido.items.map(item =>
                `${item.quantity} × ${item.title} · ${moneda.format(Number(item.unit_price))} c/u`
            ).join("\n");
            const prueba = registro.orden_id.startsWith("ORDTST");
            const respuesta = await transporte.sendMail({
                from: remitente,
                to: { address: pedido.email, name: "" },
                messageId: `<pedido-${registro.orden_id}@${SMTP_FROM.split("@")[1]}>`,
                subject: `${prueba ? "[Prueba] " : ""}Pedido confirmado | 3 Hermanos Decants`,
                text: [
                    "Gracias por tu compra en 3 Hermanos Decants.",
                    prueba ? "Este pedido corresponde a una compra de prueba." : "Mercado Pago confirmó tu pago.",
                    `Orden: ${registro.orden_id}`,
                    "",
                    productos,
                    "",
                    `Total: ${moneda.format(Number(pedido.total))} MXN`,
                    "",
                    "Conserva el número de orden para cualquier aclaración."
                ].join("\n")
            });
            if (!respuesta.accepted?.length) throw new Error("El servidor SMTP no aceptó el correo.");
            guardarEnvio.run(registro.referencia, registro.intentos);
            console.log("Correo de confirmación aceptado por SMTP:", registro.orden_id);
        } catch (error) {
            console.error("Correo de pedido pendiente:", registro?.orden_id || "", error.code || error.name);
            if (registro) {
                const espera = Math.min(60, 2 ** Math.min(registro.intentos, 6)) * minuto;
                try {
                    reprogramar.run(Date.now() + espera, registro.referencia, registro.intentos);
                } catch {
                    console.error("No se pudo actualizar la cola de correos.");
                }
            }
        } finally {
            procesando = false;
        }
    }

    const reloj = setInterval(() => void procesar(), 5_000);
    reloj.unref();

    return {
        registrar(orden) {
            const email = orden.payer?.email?.trim();
            if (!email || !formatoEmail.test(email) || email.length > 254) return;
            try {
                guardar.run(orden.external_reference, JSON.stringify({
                    email,
                    items: orden.items,
                    total: orden.total_amount
                }));
            } catch (error) {
                console.error("No se pudo guardar el correo del pedido:", error.code || error.name);
            }
        },
        confirmar(resultado, referencia, importeEsperado) {
            if (resultado.status !== "processed" || resultado.status_detail !== "accredited" ||
                !idOrdenValido.test(resultado.id || "") || typeof referencia !== "string") return;

            try {
                const registro = buscar.get(referencia);
                if (!registro) return;
                const { total } = JSON.parse(registro.pedido);
                const importeConfirmado = resultado.total_amount ?? importeEsperado;
                if (importeConfirmado == null || Number(importeConfirmado) !== Number(total)) return;
                programar.run(resultado.id, referencia);
                setImmediate(() => void procesar());
            } catch (error) {
                console.error("No se pudo programar el correo del pedido:", error.code || error.name);
            }
        }
    };
}

module.exports = { iniciarCorreosPedidos };
