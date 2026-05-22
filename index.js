const {
  Client,
  GatewayIntentBits,
  EmbedBuilder
} = require('discord.js');

const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

const TOKEN = process.env.DISCORD_TOKEN;

// ID do canal onde vai mandar as regras
const CHANNEL_ID = '1507339052079382549';

client.once('clientReady', async () => {
  console.log(`✅ Bot ligado como ${client.user.tag}`);

  try {
    const channel = await client.channels.fetch(CHANNEL_ID);

    const embed = new EmbedBuilder()
      .setTitle('🌑👑 SHADOW COMMUNITY — REGRAS OFICIAIS DO DISCORD 👑🌑')
      .setDescription(`
📢 Bem-vindo à nossa comunidade | 🤝 Respeito | ⚖️ Organização | 🔥 Diversão

❗ Ao permanecer no servidor, você concorda com todas as regras abaixo.
⚠️ Quebrar qualquer regra pode resultar em punição sem aviso prévio.

━━━━━━━━━━━━━━━━━━━━━━

🤝 **1. RESPEITO É OBRIGATÓRIO**

Todos os membros devem manter respeito com qualquer pessoa dentro do servidor.

❌ Xingamentos excessivos  
❌ Racismo  
❌ Homofobia  
❌ Preconceito religioso  
❌ Discriminação  
❌ Assédio ou perseguição  
❌ Toxicidade  
❌ Falta de respeito com a staff

━━━━━━━━━━━━━━━━━━━━━━

💬 **2. CHAT E CONVERSAS**

❌ Flood  
❌ Spam  
❌ Caps Lock excessivo  
❌ Conteúdo ofensivo

━━━━━━━━━━━━━━━━━━━━━━

🔗 **3. DIVULGAÇÃO**

❌ Divulgar outros servidores  
❌ Links suspeitos  
❌ Propaganda sem permissão

━━━━━━━━━━━━━━━━━━━━━━

🎤 **4. CANAIS DE VOZ**

❌ Gritar  
❌ Spam de áudio  
❌ Trollagem sonora

━━━━━━━━━━━━━━━━━━━━━━

👮 **5. RESPEITO À STAFF**

⚖️ Decisões da staff devem ser respeitadas

━━━━━━━━━━━━━━━━━━━━━━

🎫 **6. TICKETS E SUPORTE**

Use com responsabilidade.

━━━━━━━━━━━━━━━━━━━━━━

🔨 **7. SISTEMA DE PUNIÇÕES**

📌 Advertência  
📌 Silenciamento  
📌 Suspensão  
📌 Banimento

━━━━━━━━━━━━━━━━━━━━━━

🌑 **SHADOW COMMUNITY**

💎 Respeito gera respeito.
🔥 Uma comunidade forte começa com membros conscientes.
`)
      .setColor('#6d2cff')
      .setFooter({ text: 'Shadow Community' });

    await channel.send({
      embeds: [embed]
    });

    console.log('✅ Regras enviadas com sucesso');
  } catch (err) {
    console.log('❌ Erro:', err.message);
  }
});

client.login(TOKEN);