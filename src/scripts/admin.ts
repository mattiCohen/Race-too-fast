import type { UserData } from '../data/users';

const USERS_KEY = "raceAppUsers";

function loadUsersFromStorage(): UserData[] {
  const data = localStorage.getItem(USERS_KEY);
  return data ? JSON.parse(data) : [];
}

function saveUsersToStorage(users: UserData[]): void {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function renderUsers(): void {
  const users = loadUsersFromStorage();
  const list = document.getElementById("users-list")!;
  list.innerHTML = "";

  if (users.length === 0) {
    list.innerHTML = "<li>אין משתמשים רשומים.</li>";
    return;
  }

  users.forEach((user: UserData, index: number) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <strong>${user.name}</strong> (XP: ${user.xp || 0})<br>
      <button onclick="editUser(${index})">✏️ ערוך</button>
      <button onclick="deleteUser(${index})">🗑️ מחק</button>
    `;
    list.appendChild(li);
  });
}

function deleteUser(index: number): void {
  const users = loadUsersFromStorage();
  users.splice(index, 1);
  saveUsersToStorage(users);
  renderUsers();
}

function editUser(index: number): void {
  const users = loadUsersFromStorage();
  const user = users[index];
  const userLi = document.querySelectorAll("#users-list li")[index];

  userLi.innerHTML = `
    <label>שם:
      <input type="text" id="edit-name-${index}" value="${user.name}">
    </label><br>
    <label>גיל:
      <input type="number" id="edit-age-${index}" value="${user.age}">
    </label><br>
    <label>אימייל:
      <input type="email" id="edit-email-${index}" value="${user.email || ''}">
    </label><br>
    <label>XP:
      <input type="number" id="edit-xp-${index}" value="${user.xp || 0}">
    </label><br>
    <label>תמונת פרופיל:
      <input type="file" id="edit-pic-${index}" accept="image/*">
    </label><br>
    <img src="${user.image || ''}" alt="תמונה נוכחית" 
         style="max-width: 100px; display: ${user.image ? 'block' : 'none'};"><br>
    <div class="edit-buttons">
      <button onclick="saveUser(${index})">💾 שמור</button>
      <button onclick="cancelEdit(${index})">❌ בטל</button>
    </div>
  `;
}

async function saveUser(index: number): Promise<void> {
  const users = loadUsersFromStorage();

  const name = (document.getElementById(`edit-name-${index}`) as HTMLInputElement).value.trim();
  const age = Number((document.getElementById(`edit-age-${index}`) as HTMLInputElement).value);
  const email = (document.getElementById(`edit-email-${index}`) as HTMLInputElement).value.trim();
  const xp = Number((document.getElementById(`edit-xp-${index}`) as HTMLInputElement).value);
  const profilePicInput = document.getElementById(`edit-pic-${index}`) as HTMLInputElement;

  if (profilePicInput.files && profilePicInput.files[0]) {
    users[index].image = await fileToBase64(profilePicInput.files[0]);
  }

  users[index].name = name;
  users[index].age = age;
  users[index].email = email;
  users[index].xp = xp;

  saveUsersToStorage(users);
  renderUsers();
}

function cancelEdit(index: number): void {
  renderUsers();
}

function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  // @ts-ignore
  if (typeof loadNav === "function") loadNav();
  renderUsers();
});

// Make functions available globally for onclick
(window as any).editUser = editUser;
(window as any).deleteUser = deleteUser;
(window as any).saveUser = saveUser;
(window as any).cancelEdit = cancelEdit;
