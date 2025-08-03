interface Race {
  id: string;
  name: string;
  description: string;
  image: string;
  duration: number;
  instructions: string;
  difficulty: string;
  video?: string;
}

function loadRaces(): void {
  const races: Race[] = JSON.parse(localStorage.getItem("races") || "[]");
  const list = document.getElementById("races-list")!;
  list.innerHTML = "";

  races.forEach((race) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <strong>🏁 ${race.name}</strong>
      <img src="/assets/images/${race.image}" alt="${race.name}" style="max-width:200px;" />
      <p>⏱️ משך: ${race.duration} שניות</p>
      <p>📄 תיאור: ${race.description}</p>
      <p>📘 הוראות: ${race.instructions}</p>
      <p>🎯 קושי: ${race.difficulty}</p>
      ${race.video ? `<p>🎥 <video src="/assets/videos/${race.video}" controls style="max-width:300px;"></video></p>` : ""}
      <div class="edit-buttons">
        <button onclick="editRace('${race.id}')">✏️ ערוך</button>
        <button onclick="deleteRace('${race.id}')">🗑️ מחק</button>
      </div>
    `;
    list.appendChild(li);
  });
}

function deleteRace(id: string): void {
  const confirmed = confirm("האם אתה בטוח שברצונך למחוק את המרוץ?");
  if (!confirmed) return;

  const races: Race[] = JSON.parse(localStorage.getItem("races") || "[]");
  const updated = races.filter((race) => race.id !== id);
  localStorage.setItem("races", JSON.stringify(updated));
  loadRaces();
}

function editRace(id: string): void {
  localStorage.setItem("editRaceId", id);
  window.location.href = "add-race.html";
}

window.addEventListener("DOMContentLoaded", loadRaces);
(window as any).editRace = editRace;
(window as any).deleteRace = deleteRace;
