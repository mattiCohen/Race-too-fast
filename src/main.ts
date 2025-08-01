interface User {
  name: string;
  id: string;
  age: number;
  email?: string;
  profilePic?: string;
  password: string;
  XP: number;
  badge: string;
  scoreHistory: Array<{ raceId: string; score: number }>;
}

// פונקציות לעבודה עם localStorage
const USERS_KEY = 'raceAppUsers';

function saveUsersToStorage(users: User[]) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function loadUsersFromStorage(): User[] {
  const data = localStorage.getItem(USERS_KEY);
  return data ? JSON.parse(data) : [];
}

// טען משתמשים מה-storage בהתחלה
let users: User[] = loadUsersFromStorage();

document.addEventListener('DOMContentLoaded', () => {
  const signupForm = document.getElementById('signup-form') as HTMLFormElement | null;
  const loginForm = document.getElementById('login-form') as HTMLFormElement | null;
  const signupError = document.getElementById('signup-error') as HTMLDivElement | null;

  if (signupForm && signupError) {
    // הסר מאזינים קודמים כדי למנוע כפילות
    signupForm.removeEventListener('submit', submitSignupHandler);
    signupForm.addEventListener('submit', submitSignupHandler);
  }

  if (loginForm) {
    // הסר מאזינים קודמים כדי למנוע כפילות
    loginForm.removeEventListener('submit', submitLoginHandler);
    loginForm.addEventListener('submit', submitLoginHandler);
  }

  document.getElementById('show-users')?.addEventListener('click', () => {
    const usersListDiv = document.getElementById('users-list');
    if (!usersListDiv) return;

    const users = JSON.parse(localStorage.getItem('raceAppUsers') || '[]');
    usersListDiv.textContent = JSON.stringify(users, null, 2);
  });
});

async function submitSignupHandler(e: Event) {
  e.preventDefault();

  const signupForm = e.target as HTMLFormElement;
  const signupError = document.getElementById('signup-error') as HTMLDivElement;

  const name = (document.getElementById('signup-name') as HTMLInputElement).value.trim();
  const id = (document.getElementById('signup-id') as HTMLInputElement).value.trim();
  const age = Number((document.getElementById('signup-age') as HTMLInputElement).value);
  const email = (document.getElementById('signup-email') as HTMLInputElement).value.trim();
  const password = (document.getElementById('signup-password') as HTMLInputElement).value;
  const passwordConfirm = (document.getElementById('signup-password-confirm') as HTMLInputElement).value;
  const profilePicInput = document.getElementById('signup-profile-pic') as HTMLInputElement;

  // בדיקה שהסיסמאות תואמות
  if (password !== passwordConfirm) {
    signupError.textContent = 'הסיסמאות לא תואמות.';
    signupError.style.color = 'red';
    signupError.style.display = 'block';
    return;
  } else {
    signupError.style.display = 'none';
  }

  // בדיקה אם משתמש כבר קיים
  const exists = users.some(u => u.id === id);
  if (exists) {
    signupError.textContent = 'משתמש עם תעודת זהות זו כבר קיים.';
    signupError.style.color = 'red';
    signupError.style.display = 'block';
    return;
  } else {
    signupError.style.display = 'none';
  }

  // המרת תמונת פרופיל ל-base64
  let profilePicBase64 = '';
  if (profilePicInput.files && profilePicInput.files[0]) {
    profilePicBase64 = await fileToBase64(profilePicInput.files[0]);
  }

  const newUser: User = {
    name,
    id,
    age,
    email: email || undefined,
    profilePic: profilePicBase64,
    password,
    XP: 0,
    badge: 'מתחיל',
    scoreHistory: [],
  };

  users.push(newUser);
  saveUsersToStorage(users); // שמור ל-localStorage

  signupError.textContent = 'ההרשמה בוצעה בהצלחה!';
  signupError.style.color = 'green';
  signupError.style.display = 'block';
  signupForm.reset();

  // מעבר לדף הבית מיד אחרי הרשמה
  window.location.href = '/index.html';
  return;
}

function submitLoginHandler(e: Event) {
  e.preventDefault();

  const loginForm = e.target as HTMLFormElement;
  const errorDiv = document.getElementById('login-error') as HTMLDivElement;

  const loginInput = (document.getElementById('login-email') as HTMLInputElement).value.trim();
  const password = (document.getElementById('login-password') as HTMLInputElement).value;

  // מחפש משתמש שמייל או שם תואמים עם הסיסמה
  const user = users.find(u =>
    (u.email === loginInput || u.name === loginInput) && u.password === password
  );

  if (user) {
    errorDiv.style.display = 'none';
    localStorage.setItem('loggedInUser', JSON.stringify(user));
    window.location.href = '/index.html';
    return;
  } else {
    errorDiv.textContent = 'שם משתמש/אימייל או סיסמה שגויים. נסה שוב.';
    errorDiv.style.display = 'block';
  }
}

function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = error => reject(error);
    reader.readAsDataURL(file);
  });
}
