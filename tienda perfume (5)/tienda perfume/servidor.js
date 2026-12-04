require("dotenv").config();
const express = require("express");
const { iniciarCorreosPedidos } = require("./correo-pedidos");
const correosPedidos = iniciarCorreosPedidos();
const path = require("node:path");
const { createHash } = require("node:crypto");
const { MercadoPagoConfig, Order, WebhookSignatureValidator } = require("mercadopago");

const accessToken = process.env.MP_ACCESS_TOKEN?.trim();
const publicKey = process.env.MP_PUBLIC_KEY?.trim();
const webhookSecret = process.env.MP_WEBHOOK_SECRET?.trim();
const categoryId = process.env.MP_CATEGORY_ID?.trim();

if (!accessToken || /^(?:MP_ACCESS_TOKEN|PEGA_AQUI_.*)$/.test(accessToken)) {
    console.error("Configura MP_ACCESS_TOKEN en .env antes de iniciar el servidor.");
    process.exit(1);
}

const app = express();
require("./auth")(app);
const port = Number(process.env.PORT || 3000);
const ordenes = new Order(new MercadoPagoConfig({
    accessToken,
    options: { timeout: 10000, maxRetries: 0 }
}));

const catalogo = {
    "212": { nombre: "212 VIP Black", precios: { "5": 100, "10": 180 } },
    "adge": { nombre: "Acqua Di Gio EDT", precios: { "5": 95, "10": 170 } },
    "adgp": { nombre: "Acqua Di Gio Parfum", precios: { "5": 150, "10": 280 } },
    "aet": { nombre: "Aether Extrait", precios: { "5": 70, "10": 120 } },
    "aqd": { nombre: "Aqua Dubai", precios: { "5": 80, "10": 150 } },
    "aou": { nombre: "Art Of Universe", precios: { "5": 80, "10": 140 } },
    "bdc": { nombre: "Bleu De Chanel Parfum", precios: { "5": 210, "10": 400 } },
    "cg": { nombre: "Coach Green", precios: { "5": 70, "10": 120 } },
    "ive": { nombre: "Invictus Victory Elixir", precios: { "5": 150, "10": 260 } },
    "lat": { nombre: "Khamrah", precios: { "5": 80, "10": 140 } },
    "lbp": { nombre: "Le Beau Le Parfum", precios: { "5": 200, "10": 360 } },
    "lme": { nombre: "Le Male Elixir", precios: { "5": 200, "10": 360 } },
    "ysl": { nombre: "Y Yves Saint Laurent", precios: { "5": 200, "10": 360 } },
    "9amd": { nombre: "9AM Dive", precios: { "5": 90, "10": 150 } },
    "9pmr": { nombre: "9PM Rebel", precios: { "5": 90, "10": 150 } },
    "9pm": { nombre: "9PM", precios: { "5": 80, "10": 140 } },
    "ha": { nombre: "Hawas Atlantis", precios: { "5": 70, "10": 120 } },
    "hi": { nombre: "Hawas Kobra", precios: { "5": 70, "10": 120 } },
    "nr": { nombre: "Nitro Red", precios: { "5": 70, "10": 120 } },
    "oh": { nombre: "Odyssey Home", precios: { "5": 60, "10": 100 } },
    "oms": { nombre: "Odyssey Mandarin Sky", precios: { "5": 70, "10": 120 } },
    "full-oms": { nombre: "Odyssey Mandarin Sky · Frasco Completo", precios: { "5": 899, "10": 1299 } }
};

app.get(["/", "/inicio2.html"], (_req, res) => {
    res.sendFile(path.join(__dirname, "inicio2.html"));
});

app.get("/inicio.css", (_req, res) => {
    res.sendFile(path.join(__dirname, "inicio.css"));
});

app.get("/inicio2.js", (_req, res) => {
    res.sendFile(path.join(__dirname, "inicio2.js"));
});

app.use("/imagenes", express.static(path.join(__dirname, "imagenes")));
app.use("/models", express.static(path.join(__dirname, "models")));

app.get("/checkout/config", (_req, res) => {
    res.set("Cache-Control", "no-store").json({ publicKey: publicKey || null });
});

function prepararProductos(productos) {
    if (!Array.isArray(productos) || productos.length === 0) return null;

    let centavos = 0;
    const items = [];

    for (const item of productos) {
        const { id, ml, cantidad } = item ?? {};
        if (typeof id !== "string" || !Object.hasOwn(catalogo, id)) return null;
        if (ml !== "5" && ml !== "10") return null;
        if (!Number.isSafeInteger(cantidad) || cantidad < 1) return null;

        const { nombre, precios } = catalogo[id];
        const precio = precios[ml];
        const medida = id === "full-oms" ? Number(ml) * 10 : ml;
        centavos += precio * 100 * cantidad;
        if (!Number.isSafeInteger(centavos)) return null;

        items.push({
            title: `${nombre} · ${medida} ml`,
            external_code: `${id}-${medida}ml`,
            unit_price: precio.toFixed(2),
            quantity: cantidad,
            ...(categoryId && { category_id: categoryId })
        });
    }

    return { importe: (centavos / 100).toFixed(2), items };
}

app.post("/process_order", express.json({ limit: "16kb" }), async (req, res) => {
    const { productos, envio, payer, payment_method: metodo, deviceId, importeMostrado } = req.body ?? {};
    const compra = prepararProductos(productos);

    if (!compra) {
        return res.status(400).json({ error: "Revisa los productos del carrito." });
    }

    const { importe, items } = compra;

    if (importeMostrado != null && Number(importeMostrado) !== Number(importe)) {
        return res.status(400).json({
            error: "El total del carrito cambió. Vuelve a agregar los productos y revisa el importe."
        });
    }

    if (["nombre", "apellido", "direccion", "ciudad"].some(campo =>
        typeof envio?.[campo] !== "string" || !envio[campo].trim()
    )) {
        return res.status(400).json({ error: "Completa los datos de envío." });
    }

    if (
        typeof payer?.email !== "string" || !payer.email.trim() ||
        typeof metodo?.id !== "string" || !metodo.id.trim() ||
        !["credit_card", "debit_card", "prepaid_card"].includes(metodo.type) ||
        typeof metodo.token !== "string" || !metodo.token.trim() ||
        (metodo.type === "credit_card" && (!Number.isSafeInteger(metodo.installments) || metodo.installments < 1))
    ) {
        return res.status(400).json({ error: "Revisa los datos del formulario de pago." });
    }

    const telefono = typeof envio.telefono === "string" ? envio.telefono.trim() : "";
    if (telefono && !/^\d{10}$/.test(telefono)) {
        return res.status(400).json({ error: "El teléfono debe tener 10 dígitos." });
    }

    const pagador = {
        email: payer.email.trim(),
        first_name: envio.nombre.trim(),
        last_name: envio.apellido.trim(),
        ...(telefono && { phone: { number: telefono } })
    };

    if (payer.identification?.type && payer.identification?.number) {
        pagador.identification = {
            type: payer.identification.type,
            number: payer.identification.number
        };
    }

    const clave = createHash("sha256").update(metodo.token).digest("hex");
    const referencia = `decant-${clave.slice(0, 32)}`;

    const orden = {
        type: "online",
        processing_mode: "automatic",
        external_reference: referencia,
        total_amount: importe,
        items,
        payer: pagador,
        transactions: {
            payments: [{
                amount: importe,
                payment_method: {
                    id: metodo.id,
                    type: metodo.type,
                    token: metodo.token,
                    installments: metodo.type === "credit_card" ? metodo.installments : 1,
                    ...(metodo.type === "credit_card" && { statement_descriptor: "3H DECANTS" })
                }
            }]
        }
    };

    const requestOptions = { idempotencyKey: clave };
    if (typeof deviceId === "string" && /^[\x21-\x7e]{1,512}$/.test(deviceId)) {
        requestOptions.meliSessionId = deviceId;
    }

    try {
        correosPedidos.registrar(orden);
        const resultado = await ordenes.create({ body: orden, requestOptions });
        correosPedidos.confirmar(resultado, orden.external_reference, orden.total_amount);
        if (!resultado.id || !resultado.status) {
            return res.status(502).json({
                error: "Mercado Pago devolvió una respuesta incompleta.",
                referencia
            });
        }

        let estado = "pendiente";

        if (resultado.status === "processed" && resultado.status_detail === "accredited") {
            estado = "aprobado";
        } else if (["failed", "canceled", "expired"].includes(resultado.status)) {
            estado = "rechazado";
        }

        console.log("Orden de Mercado Pago:", resultado.id, estado,
            requestOptions.meliSessionId ? "| Device ID: enviado" : "| Device ID: no disponible");

        return res.json({
            estado,
            ordenId: resultado.id,
            referencia
        });
    } catch (error) {
        if (error.status === 402) {
            return res.json({ estado: "rechazado", referencia });
        }

        console.error("Mercado Pago no confirmó la orden.", {
            referencia,
            status: error.status || null,
            tipo: error.name
        });
        return res.status(502).json({
            error: "No se pudo confirmar el pago.",
            referencia
        });
    }
});

const formatoIdOrden = /^ORD[A-Z0-9]{6,61}$/;

app.post("/webhooks/mercadopago", async (req, res) => {
    if (!webhookSecret) return res.sendStatus(503);

    const id = req.query["data.id"];
    const xRequestId = req.get("x-request-id");
    if (typeof id !== "string" || !formatoIdOrden.test(id.toUpperCase()) || !xRequestId) {
        return res.sendStatus(400);
    }

    try {
        WebhookSignatureValidator.validate({
            xSignature: req.get("x-signature"),
            xRequestId,
            dataId: id,
            secret: webhookSecret
        });
    } catch {
        return res.sendStatus(401);
    }

    try {
        const orden = await ordenes.get({ id: id.toUpperCase() });
        if (!orden.id || !orden.status) return res.sendStatus(502);
        correosPedidos.confirmar(orden, orden.external_reference);
        console.log("Webhook de Mercado Pago:", orden.id, orden.status, orden.status_detail);
        return res.sendStatus(200);
    } catch (error) {
        console.error("No se pudo verificar la orden notificada:", id, error.status || error.name);
        return res.sendStatus(502);
    }
});

async function consultarOrden(id) {
    if (typeof id !== "string" || !formatoIdOrden.test(id)) {
        console.error("Indica un Order ID de Mercado Pago.");
        process.exitCode = 1;
        return;
    }

    try {
        const orden = await ordenes.get({ id });
        console.log({
            ordenId: orden.id,
            estado: orden.status,
            detalle: orden.status_detail,
            referencia: orden.external_reference
        });
    } catch (error) {
        console.error("No se pudo consultar la orden:", error.status || error.name);
        process.exitCode = 1;
    }
}

if (process.argv[2] === "consultar") {
    consultarOrden(process.argv[3]);
} else {
    app.listen(port, "127.0.0.1", () => {
        console.log(`Tienda disponible en http://127.0.0.1:${port}`);
    });
}
