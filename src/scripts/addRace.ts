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

const form = document.getElementById("race-form") as HTMLFormElement;
const message = document.getElementById("message") as HTMLElement;
const editRaceId = localStorage.getItem("editRaceId");

if (editRaceId) {
  const races: Race[] = JSON.parse(localStorage.getItem("races") || "[]");
  const race = races.find(r => r.id === editRaceId);

  if (race) {
    (document.getElementById("name") as HTMLInputElement).value = race.name;
    (document.getElementById("description") as HTMLTextAreaElement).value = race.description;
    (document.getElementById("image") as HTMLInputElement).value = race.image;
    (document.getElementById("duration") as HTMLInputElement).value = String(race.duration);
    (document.getElementById("instructions") as HTMLTextAreaElement).value = race.instructions;
    (document.getElementById("difficulty") as HTMLSelectElement).value = race.difficulty;
    (document.getElementById("video") as HTMLInputElement).value = race.video || "";
  }
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = (document.getElementById("name") as HTMLInputElement).value.trim();
  const description = (document.getElementById("description") as HTMLTextAreaElement).value.trim();
  const image = (document.getElementById("image") as HTMLInputElement).value.trim();
  const duration = Number((document.getElementById("duration") as HTMLInputElement).value);
  const instructions = (document.getElementById("instructions") as HTMLTextAreaElement).value.trim();
  const difficulty = (document.getElementById("difficulty") as HTMLSelectElement).value;
  const video = (document.getElementById("video") as HTMLInputElement).value.trim();

  const races: Race[] = JSON.parse(localStorage.getItem("races") || "[]");

  if (editRaceId) {
    const index = races.findIndex(r => r.id === editRaceId);
    if (index !== -1) {
      races[index] = {
        id: editRaceId,
        name,
        description,
        image,
        duration,
        instructions,
        difficulty,
        video,
      };
    }
    localStorage.removeItem("editRaceId");
    message.textContent = "✅ המרוץ עודכן בהצלחה!";
  } else {
    const newRace: Race = {
      id: Date.now().toString(),
      name,
      description,
      image,
      duration,
      instructions,
      difficulty,
      video,
    };
    races.push(newRace);
    message.textContent = "✅ המרוץ נוסף בהצלחה!";
  }

  localStorage.setItem("races", JSON.stringify(races));
  form.reset();

  setTimeout(() => {
    message.textContent = "";
    window.location.href = "admin-races.html";
  }, 1000);
});
