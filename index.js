const { Client, GatewayIntentBits } = require("discord.js");
const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.GuildMembers
    ]
});

const frases = [
    "O grupo morreu man 😂",
    "Alguém respira aí, tá um silêncio… 🥶",
    "Esse grupo tá mais morto que meu celular sem carregar 🔋💀",
    "Ei, alguém puxa assunto aí antes que eu durma 😴",
    "Esse Alex do grupo é um safado, trocou os parça por uma mulher 😭🤣",
    "Sobrou nada pro Betinha 😭😭",
    "Oremos para que sobre algo pro Beta, principalmente pro Alex e o Black 🙏😂",
    "Estou farmando aura 🌌",
];

client.on("ready", () => {
    console.log(`Bot logado como ${client.user.tag}`);
});

// Mensagem automática quando alguém entra
client.on("guildMemberAdd", (member) => {
    const canal = member.guild.systemChannel;
    if (canal) {
        canal.send(`${member} vc é um beta ou um Alpha supremo como eu? Dependendo, vc não vai ser bem vindo 🍷`);
    }
});

client.on("messageCreate", (msg) => {
    if (msg.author.bot) return;

    const texto = msg.content.toLowerCase();

    // -------------------------------
    // 🔥 REAÇÃO DE PALESTRA (nível 2)
    // -------------------------------
    if (texto.includes("bom dia")) {
        msg.reply("bom dia é o car*lho, acordei agora 😴☕");
    }

    if (texto.includes("boa noite")) {
        msg.reply("durma cedo pra farmar aura amanhã 🌌😈");
    }

    if (texto.includes("fome")) {
        msg.reply("vai comer ar então 😭🍽️");
    }

    if (texto.includes("beta")) {
        msg.reply("beta detected 🍷😔");
    }

    if (texto.includes("alpha")) {
        msg.reply("um Alpha supremo foi detectado 😈🔥");
    }

    // -------------------------------------------
    // 🤖 INTERAÇÃO INTELIGENTE (nível 3)
    // -------------------------------------------
    const chamou = (
        texto.includes("alpha supremo") ||
        texto.includes("alpha") ||
        texto.includes("supremo") ||
        texto.includes("bot") ||
        msg.mentions.has(client.user)
    );

    if (chamou) {
        const respostas = [
            "fala man 😎",
            "que foi? tô farmando aura 🌌",
            "se for pra falar besteira nem me chama 🍷😔",
            "tô aqui, o supremo chegou 😈🔥",
            "mano… o Alex ainda continua safado? 😭",
            "manda a braba então",
            "relaxa aí beta 🍷😂",
        ];
        const r = respostas[Math.floor(Math.random() * respostas.length)];
        return msg.reply(r);
    }

    // ---------------------------------------------------
    // 💀 CHAT MORRENDO — frases aleatórias (nível 2)
    // ---------------------------------------------------
    if (Math.random() < 0.03) { // 3% de chance por mensagem
        const frase = frases[Math.floor(Math.random() * frases.length)];
        msg.channel.send(frase);
    }
});

require('dotenv').config();
client.login(process.env.DISCORD_BOT_TOKEN);



