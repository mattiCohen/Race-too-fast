# 🏁 מרוץ יותר מידי מהיר – Race Too Fast

מערכת מבוססת דפדפן לניהול משתמשים, תחרויות ודירוגים בעולם מרוצי מכוניות משוגע.

## 🚀 תכולת הפרויקט

- מערכת התחברות והרשמה עם שמירה ב־`localStorage`
- תצוגה של משתמשים ופרטי פרופיל
- תמיכה במשתמשי מנהל עם הרשאות נוספות
- ממשק מרוצים עם ניקוד ודירוגים
- ניווט דינאמי דרך קומפוננטת `nav.html`

---

## 🛠️ טכנולוגיות בשימוש

- TypeScript
- Vite
- HTML, CSS
- DOM APIs
- `localStorage` לשמירת משתמשים ונתוני תחרות

---

## 📂 מבנה תיקיות

```text
race-too-fast/
├── public/
│   ├── components/      # קבצים חוזרים כמו nav.html
│   └── assets/          # תמונות וקבצים סטטיים
├── src/
│   ├── pages/           # דפי HTML (login, signup, etc.)
│   ├── css/             # עיצוב בסיסי
│   └── main.ts          # קובץ כניסה (אם יש)
├── index.html
├── tsconfig.json
├── package.json
└── README.md
