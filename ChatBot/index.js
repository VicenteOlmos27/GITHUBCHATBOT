const venom = require("venom-bot");

venom
  .create({
    session: "test-bot",
    multidevice: true,
    headless: false, // ← IMPORTANTE
    browserArgs: ["--no-sandbox", "--disable-setuid-sandbox"], // ← IMPORTANTE
  })
  .then((client) => start(client))
  .catch((err) => console.log(err));

function start(client) {
  console.log("Bot iniciado y escuchando mensajes...");

  client.onMessage((message) => {
  console.log("MENSAJE DETECTADO:", message);

  client.sendText(message.from, "Recibí tu mensaje: " + message.body);
});

}
