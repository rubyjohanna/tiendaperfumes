const fs = require("node:fs");
const path = require("node:path");

const archivo = path.join(__dirname, "servidor.js");
const inicio = 'const express = require("express");';
const crear = "const resultado = await ordenes.create({ body: orden, requestOptions });";
const webhook = 'app.post("/webhooks/mercadopago",';
const recibir = "console.log(\"Webhook de Mercado Pago:\", orden.id, orden.status, orden.status_detail);";
const respaldo = path.join(__dirname, "servidor.sin-correo.bak");

try {
    const original = fs.readFileSync(archivo, "utf8");
    const salto = original.includes("\r\n") ? "\r\n" : "\n";
    const ocurreUnaVez = texto => original.split(texto).length === 2;
    if (original.includes('require("./correo-pedidos")')) {
        console.log("El correo de pedidos ya está integrado.");
    } else if (![inicio, crear, webhook, recibir].every(ocurreUnaVez) ||
        original.indexOf(recibir) < original.indexOf(webhook) ||
        original.indexOf(crear) > original.indexOf(webhook)) {
        throw new Error("Tu servidor.js tiene otra estructura. Se conservó intacto.");
    } else {
        const modificado = original
            .replace(inicio, inicio + salto +
                'const { iniciarCorreosPedidos } = require("./correo-pedidos");' + salto +
                "const correosPedidos = iniciarCorreosPedidos();")
            .replace(crear, "correosPedidos.registrar(orden);" + salto + "        " + crear + salto +
                "        correosPedidos.confirmar(resultado, orden.external_reference, orden.total_amount);")
            .replace(recibir, "correosPedidos.confirmar(orden, orden.external_reference);" + salto + "        " + recibir);
        if (!fs.existsSync(respaldo)) fs.copyFileSync(archivo, respaldo, fs.constants.COPYFILE_EXCL);
        const temporal = path.join(__dirname, ".servidor-correo.tmp");
        fs.writeFileSync(temporal, modificado, { encoding: "utf8", flag: "wx" });
        fs.renameSync(temporal, archivo);
        console.log("Correo de pedidos integrado. Respaldo: servidor.sin-correo.bak");
    }
} catch (error) {
    console.error(error.message);
    process.exitCode = 1;
}
