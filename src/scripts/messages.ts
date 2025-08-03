// scripts/messages.ts

document.addEventListener("DOMContentLoaded", () => {
  if (typeof loadNav === "function") loadNav();

  const list = document.getElementById("messages-list") as HTMLUListElement;
  const messages = JSON.parse(localStorage.getItem("messages") || "[]");

  if (messages.length === 0) {
    list.innerHTML = "<li>אין הודעות כרגע.</li>";
    return;
  }

  messages.forEach((msg: any, index: number) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <strong>${msg.name}</strong> (${msg.email})<br>
      <em>${new Date(msg.time).toLocaleString()}</em><br>
      ${msg.message}<br>
      <button onclick="deleteMessage(${index})">🗑️ מחק</button>
    `;
    list.appendChild(li);
  });
});

function deleteMessage(index: number) {
  const messages = JSON.parse(localStorage.getItem("messages") || "[]");
  messages.splice(index, 1);
  localStorage.setItem("messages", JSON.stringify(messages));
  location.reload();
}

// הפוך ל־global בשביל onclick
(window as any).deleteMessage = deleteMessage;

function loadNav() {
  // במידת הצורך, תטעין את תפריט הניווט כאן
}
