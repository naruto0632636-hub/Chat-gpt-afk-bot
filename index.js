const mineflayer = require("mineflayer");
const settings = require("./settings.json");

function createBot() {
    const bot = mineflayer.createBot({
        host: settings.server.host,
        port: settings.server.port,
        username: settings.bot.username,
        auth: settings.bot.auth,
        version: settings.server.version
    });

    bot.on("login", () => {
        console.log("✅ Bot connected!");
    });

    bot.on("spawn", () => {
        console.log("✅ Bot spawned!");

        if (settings.antiAFK.enabled) {
            setInterval(() => {
                bot.setControlState("jump", true);

                setTimeout(() => {
                    bot.setControlState("jump", false);
                }, 500);
            }, settings.antiAFK.interval);
        }
    });

    bot.on("chat", (username, message) => {
        if (username === bot.username) return;

        if (message === "!ping") {
            bot.chat("Pong!");
        }

        if (message === "!hello") {
            bot.chat("Hello " + username + "!");
        }
    });

    bot.on("end", () => {
        console.log("Disconnected! Reconnecting...");
        if (settings.reconnect.enabled) {
            setTimeout(createBot, settings.reconnect.delay);
        }
    });

    bot.on("error", (err) => {
        console.log("Error:", err.message);
    });
}

createBot();
