const fs = require('fs');
const path = require('path');

const LEADS_FILE = path.join(__dirname, 'leads.json');
const DORON_NUMBER = process.env.DORON_NUMBER || '9720522030290';

// Load existing leads
function loadLeads() {
  try {
    return JSON.parse(fs.readFileSync(LEADS_FILE, 'utf8'));
  } catch {
    return [];
  }
}

// Save a new lead
function saveLead(lead) {
  const leads = loadLeads();
  leads.push({
    ...lead,
    timestamp: new Date().toISOString(),
  });
  fs.writeFileSync(LEADS_FILE, JSON.stringify(leads, null, 2), 'utf8');
  return leads.length;
}

// Notify Doron about a new lead via WhatsApp
async function notifyDoron(client, lead) {
  const msg = `🌿 *ליד חדש מהבוט!*\n\n` +
    `👤 שם: ${lead.name || 'לא צוין'}\n` +
    `📞 טלפון: ${lead.phone || 'לא צוין'}\n` +
    `📍 אזור: ${lead.area || 'לא צוין'}\n` +
    `📝 מה צריך: ${lead.need || 'לא צוין'}\n\n` +
    `🕐 ${new Date().toLocaleString('he-IL')}`;

  try {
    const chatId = `${DORON_NUMBER}@c.us`;
    await client.sendMessage(chatId, msg);
    console.log('✅ Lead notification sent to Doron');
  } catch (err) {
    console.error('❌ Failed to notify Doron:', err.message);
  }
}

module.exports = { saveLead, notifyDoron, loadLeads };
