require('dotenv').config();
const { Client, LocalAuth, MessageMedia } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');
const { getAIResponse } = require('./ai');
const { SERVICES } = require('./services');
const { saveLead, notifyDoron } = require('./leads');

const DORON_NUMBER = process.env.DORON_NUMBER || '9720522030290';

const client = new Client({
  authStrategy: new LocalAuth(),
  puppeteer: {
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  },
});

// Show QR code in terminal
client.on('qr', (qr) => {
  console.log('📱 סרוק את הQR הזה עם WhatsApp:');
  qrcode.generateCode(qr, { small: true });
});

client.on('ready', () => {
  console.log('✅ דורון הגנן Bot is ready!');
});

client.on('authenticated', () => {
  console.log('🔐 Authenticated');
});

client.on('auth_failure', (msg) => {
  console.error('❌ Auth failed:', msg);
});

// Track if we've sent photos to a user
const sentPhotos = new Set();

client.on('message', async (msg) => {
  // Skip group messages and messages from self
  if (msg.from.includes('@g.us')) return;
  if (msg.from === `${DORON_NUMBER}@c.us`) return;
  if (msg.fromMe) return;

  const chatId = msg.from;
  const text = msg.body.trim();

  if (!text) return;

  console.log(`📩 ${chatId}: ${text}`);

  try {
    // Get AI response
    const reply = await getAIResponse(chatId, text);
    await msg.reply(reply);
    console.log(`🤖 → ${reply.substring(0, 80)}...`);

    // Send photos on first interaction
    if (!sentPhotos.has(chatId)) {
      sentPhotos.add(chatId);

      // Send 3 work photos after the first message
      setTimeout(async () => {
        try {
          await msg.reply('🖼️ הנה כמה מהעבודות האחרונות שלנו:');

          const photosToSend = [SERVICES[0], SERVICES[2], SERVICES[5]];
          for (const service of photosToSend) {
            try {
              const media = await MessageMedia.fromUrl(service.image, {
                unsafeMime: true,
              });
              await client.sendMessage(chatId, media, {
                caption: `🌿 ${service.name}`,
              });
            } catch (imgErr) {
              console.error(`❌ Failed to send image: ${imgErr.message}`);
            }
          }
        } catch (err) {
          console.error('❌ Failed to send photos:', err.message);
        }
      }, 2000);
    }

    // Check if the AI response contains lead info (name + phone pattern)
    const phoneMatch = text.match(/0\d{1,2}[-.\s]?\d{7,8}/);
    if (phoneMatch) {
      const lead = {
        chatId,
        phone: phoneMatch[0],
        name: text.replace(phoneMatch[0], '').trim() || chatId,
        need: 'מתוך שיחה בווטסאפ',
        area: 'לא צוין',
      };
      saveLead(lead);
      await notifyDoron(client, lead);
    }
  } catch (err) {
    console.error('❌ Error:', err.message);
    await msg.reply('סליחה, יש תקלה קטנה 😅 אפשר לנסות שוב?');
  }
});

client.initialize();
