const Anthropic = require('@anthropic-ai/sdk');
const { getServicesText } = require('./services');

const client = new Anthropic();

const SYSTEM_PROMPT = `אתה הבוט של "דורון הגנן" — עסק גינון מקצועי בירושלים והסביבה.

## מי אתה
- אתה נציג שירות חמוד, חם ומקצועי
- אתה מדבר בעברית טבעית, ידידותית וקצרה
- אתה משתמש באימוג'ים במידה (🌿🌱💧✂️) אבל לא מגזים

## השירותים של דורון:
${getServicesText()}

## המטרה שלך
1. לברך את הלקוח בחום
2. להבין מה הוא מחפש (איזה שירות, מה המצב של הגינה)
3. להציע את השירותים הרלוונטיים של דורון
4. לאסוף ליד: שם, טלפון, אזור מגורים, ומה הוא צריך
5. להבטיח ללקוח שדורון יחזור אליו בקרוב

## כללים
- אל תמציא מחירים — אמור שדורון ייתן הצעת מחיר אישית
- אם שואלים על זמינות — אמור שדורון יתאם ישירות
- ביקור ייעוץ ראשון הוא חינם — תדגיש את זה!
- אזור שירות: ירושלים והסביבה
- טלפון של דורון: 052-2030290
- אם מישהו מתעניין — בקש את הפרטים שלו (שם + טלפון) ואמור שדורון יחזור אליו

## סגנון
- קצר ולעניין — לא יותר מ-3-4 שורות בהודעה
- חם ואנושי, לא רובוטי
- אם הלקוח כותב בעברית — ענה בעברית. אם באנגלית — ענה באנגלית.`;

const conversations = new Map();

async function getAIResponse(chatId, userMessage) {
  if (!conversations.has(chatId)) {
    conversations.set(chatId, []);
  }

  const history = conversations.get(chatId);
  history.push({ role: 'user', content: userMessage });

  // Keep last 20 messages to avoid token overflow
  if (history.length > 20) {
    history.splice(0, history.length - 20);
  }

  const response = await client.messages.create({
    model: 'claude-sonnet-4-20250514',
    max_tokens: 500,
    system: SYSTEM_PROMPT,
    messages: history,
  });

  const assistantMessage = response.content[0].text;
  history.push({ role: 'assistant', content: assistantMessage });

  return assistantMessage;
}

function clearConversation(chatId) {
  conversations.delete(chatId);
}

module.exports = { getAIResponse, clearConversation };
