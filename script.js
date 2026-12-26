
const elements = [
  { name: "Fire", emoji: "🔥" },
  { name: "Water", emoji: "💧" },
  { name: "Earth", emoji: "🌱" },
  { name: "Wind", emoji: "💨" },
  { name: "Punch", emoji: "👊" },
  { name: "Lightning", emoji: "⚡" },
  { name: "Ice", emoji: "❄️" },
  { name: "Volcano", emoji: "🌋" },
  { name: "Tornado", emoji: "🌪️" }
];

const recipes = {
  "Earth+Punch": { name: "Earth Slam", emoji: "🌋" },
  "Fire+Wind": { name: "Fire Tornado", emoji: "🌪️" },
  "Water+Wind": { name: "Ice", emoji: "❄️" },
  "Fire+Water": { name: "Steam", emoji: "♨️" },
  "Earth+Water": { name: "Mud", emoji: "🟤" },
  "Fire+Mud": { name: "Lava", emoji: "🌋" },
  "Earth Slam+Wind": { name: "Dust Storm", emoji: "🌪️" },
  "Earth+Ice": { name: "Frozen Earth", emoji: "🧊" },
  "Lava+Wind": { name: "Lava Storm", emoji: "🔥" },
  "Fire+Lightning": { name: "Plasma", emoji: "⚡" },
  "Lightning+Water": { name: "Electric Water", emoji: "🌊" },
  "Fire+Ice": { name: "Melted Ice", emoji: "💦" },
  "Earth+Fire": { name: "Volcano", emoji: "🌋" },
  "Fire+Tornado": { name: "Firestorm", emoji: "🔥" },
  "Tornado+Water": { name: "Hurricane", emoji: "🌀" },
  "Ice+Wind": { name: "Blizzard", emoji: "❄️" },
  "Lightning+Wind": { name: "Thunderstorm", emoji: "⛈️" },
  "Blizzard+Fire": { name: "Water", emoji: "💧" },
  "Earth Slam+Fire": { name: "Obsidian", emoji: "🖤" },
  "Earth Slam+Water": { name: "Swamp", emoji: "🐊" },
  "Firestorm+Water": { name: "Rain", emoji: "🌧️" },
  "Hurricane+Lightning": { name: "Super Storm", emoji: "🌩️" },
  "Ice+Lightning": { name: "Electric Ice", emoji: "⚡" },
  "Lava+Water": { name: "Stone", emoji: "🪨" },
  "Lightning+Plasma": { name: "Energy", emoji: "🔋" },
  "Plasma+Wind": { name: "Solar Wind", emoji: "☀️" },
  "Earth+Rain": { name: "Forest", emoji: "🌳" },
  "Steam+Wind": { name: "Cloud", emoji: "☁️" },
  "Cloud+Lightning": { name: "Storm", emoji: "⛈️" },
  "Cloud+Water": { name: "Rain", emoji: "🌧️" },
  "Crystal+Earth": { name: "Crystal", emoji: "💎" },
  "Fire+Forest": { name: "Wildfire", emoji: "🔥" },
  "Ice+Stone": { name: "Glacier", emoji: "🏔️" },
  "Crystal+Lightning": { name: "Magic Crystal", emoji: "🔮" },
  "Energy+Magic Crystal": { name: "Magic", emoji: "✨" },
  "Plasma+Solar Wind": { name: "Sun", emoji: "🌞" }
};

let selected = [];
let discovered = [];
let xp = 0;
let level = 1;

const slot1 = document.getElementById("slot1");
const slot2 = document.getElementById("slot2");
const result = document.getElementById("result");

const slots = [slot1, slot2];

function updateSlots() {
  slots[0].textContent = selected[0]?.emoji || "❔";
  slots[1].textContent = selected[1]?.emoji || "❔";
}

slots.forEach((slot, index) => {
  slot.onclick = () => {
    if (!selected[index]) return;
    selected.splice(index, 1);
    updateSlots();
  };
});

function showElements() {
  const container = document.getElementById("elements");
  container.innerHTML = "";

  const allElements = [...elements, ...discovered];

  allElements.forEach(el => {
    const item = document.createElement("button");
    item.textContent = el.emoji + " " + el.name;
    item.style.margin = "5px";
    item.onclick = () => selectElement(el);
    container.appendChild(item);
  });
}

function selectElement(el) {
  if (selected.length >= 2) {
    selected = [];
  }

  selected.push(el);
  updateSlots();
}

function updateLevel() {
  xp += 10;

  if (xp >= 50) {
    level++;
    xp -= 50;
  }

  document.getElementById("levelInfo").textContent =
    "⭐ Level: " + level + " | XP: " + xp;
}

function checkAchievements() {
  if (discovered.length === 1) {
    document.getElementById("ach1").textContent =
      "🏆 🥉 FIRST DISCOVERY";
    alert("🥉 FIRST DISCOVERY! Achievement Unlocked!");
  }

  if (discovered.length === 10) {
    document.getElementById("ach2").textContent =
      "🏆 🥈 DISCOVERY MASTER";
    alert("🥈 DISCOVERY MASTER! 10 Discoveries!");
  }

  if (discovered.length === 20) {
    document.getElementById("ach3").textContent =
      "🏆 🥇 ELEMENT LEGEND";
    alert("🥇 ELEMENT LEGEND! 20 Discoveries!");
  }
}

function playFusionSound() {
  try {
    const audio = new AudioContext();
    const oscillator = audio.createOscillator();
    const gain = audio.createGain();

    oscillator.frequency.value = 600;
    oscillator.type = "sine";

    oscillator.connect(gain);
    gain.connect(audio.destination);

    gain.gain.setValueAtTime(0.3, audio.currentTime);
    gain.gain.exponentialRampToValueAtTime(
      0.01,
      audio.currentTime + 0.5
    );

    oscillator.start();
    oscillator.stop(audio.currentTime + 0.5);
    oscillator.onended = () => audio.close();
  } catch (error) {
    console.log("Sound is not available");
  }
}

function createParticles() {
  for (let i = 0; i < 12; i++) {
    const particle = document.createElement("div");
    particle.className = "particle";
    particle.textContent = ["✨", "⭐", "💥", "🌟"][i % 4];

    particle.style.left = "50%";
    particle.style.top = "50%";

    particle.style.setProperty(
      "--x",
      (Math.random() * 300 - 150) + "px"
    );

    particle.style.setProperty(
      "--y",
      (Math.random() * 300 - 150) + "px"
    );

    document.body.appendChild(particle);

    setTimeout(() => particle.remove(), 1000);
  }
}

function fuse() {
  if (selected.length !== 2) {
    result.textContent = "Choose two elements first!";
    return;
  }

  const key = selected.map(el => el.name).sort().join("+");
  const discovery = recipes[key];

  if (discovery) {
    const alreadyKnown =
      elements.some(el => el.name === discovery.name) ||
      discovered.some(el => el.name === discovery.name);

    if (alreadyKnown) {
      result.textContent =
        discovery.emoji + " Already discovered: " + discovery.name;
    } else {
      playFusionSound();

      result.textContent =
        discovery.emoji + " NEW DISCOVERY: " + discovery.name + "!";

      result.classList.remove("new-discovery");
      void result.offsetWidth;
      result.classList.add("new-discovery");

      createParticles();

      discovered.push(discovery);

      updateLevel();
      checkAchievements();
      showElements();
    }
  } else {
    result.textContent =
      "✨ No discovery yet! Try another combination.";
  }

  selected = [];
  updateSlots();
}

showElements();
