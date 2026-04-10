const SERVICES = [
  {
    name: 'תכנון והקמת גינות',
    description: 'עיצוב מקצועי מאפס – גינת חלומות שמותאמת לטעם ולמרחב שלך',
    image: 'https://mypisga.co.il/wp-content/uploads/2021/06/IMG-20210616-WA0054.jpg',
  },
  {
    name: 'מערכות השקיה אוטומטיות',
    description: 'התקנת מערכות חכמות שחוסכות מים וזמן, עם תזמון מדויק',
    image: 'https://mypisga.co.il/wp-content/uploads/2021/06/IMG-20210616-WA0057.jpg',
  },
  {
    name: 'דשא טבעי וסינטטי',
    description: 'הנחת דשא איכותי ברמה גבוהה – ירוק ומוקפד כל השנה',
    image: 'https://mypisga.co.il/wp-content/uploads/2021/06/171726182_1127797197734671_4260519491452267249_n.jpg',
  },
  {
    name: 'גיזום ותחזוקה שוטפת',
    description: 'שמירה על הגינה מסודרת, גזומה ומטופחת לאורך כל השנה',
    image: 'https://mypisga.co.il/wp-content/uploads/2021/06/IMG-20210616-WA0055.jpg',
  },
  {
    name: 'שתילת עצים ופרחים',
    description: 'עצי פרי, עצי נוי ופרחים עונתיים שיחיו צבע לגינה',
    image: 'https://mypisga.co.il/wp-content/uploads/2021/06/IMG-20210616-WA0056.jpg',
  },
  {
    name: 'דקים, פרגולות וגדרות',
    description: 'בנייה והתקנה של אלמנטים שמשלימים את חוץ הבית',
    image: 'https://mypisga.co.il/wp-content/uploads/2021/06/IMG-20210616-WA0059.jpg',
  },
  {
    name: 'תאורת גינה',
    description: 'הארה אמנותית שמעלה את הגינה לרמה אחרת גם בלילה',
    image: 'https://mypisga.co.il/wp-content/uploads/2021/06/IMG-20210616-WA0058.jpg',
  },
  {
    name: 'ייעוץ חינם',
    description: 'ביקור ראשון ללא עלות – מגיע, מסתכל ומציע פתרונות',
    image: 'https://mypisga.co.il/wp-content/uploads/2021/06/171739113_1127797187734672_107279797322465872_n.jpg',
  },
];

function getServicesText() {
  return SERVICES.map((s, i) => `${i + 1}. *${s.name}* — ${s.description}`).join('\n');
}

function getServiceByIndex(index) {
  return SERVICES[index] || null;
}

module.exports = { SERVICES, getServicesText, getServiceByIndex };
