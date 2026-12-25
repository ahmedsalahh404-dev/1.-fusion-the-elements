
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
  "Water+Lightning": { name: "Electric Water", emoji: "🌊" },
  "Ice+Fire": { name: "Melted Ice", emoji: "💦" },
  "Earth+Fire": { name: "Volcano", emoji: "🌋" },
  "Tornado+Fire": { name: "Firestorm", emoji: "🔥" },
  "Tornado+Water": { name: "Hurricane", emoji: "🌀" },
  "Ice+Wind": { name: "Blizzard", emoji: "❄️" },
  "Lightning+Wind": { name: "Thunderstorm", emoji: "⛈️" }
};

let selected = [];
let discovered = [];

const slots = [
  document.getElementById("slot1"),
  document.getElementById("slot2")
];

slots.forEach((slot, index) => {
  slot.onclick = () => {
    if (!selected[index]) return;

    selected.splice(index, 1);

    slots[0].textContent = selected[0]?.emoji || "❔";
    slots[1].textContent = selected[1]?.emoji || "❔";
  };
});

function showElements() {
  const container = document.getElementById("elements");
  container.innerHTML = "";

  elements.forEach(el => {
    const item = document.createElement("button");
    item.textContent = el.emoji + " " + el.name;
    item.style.margin = "5px";
    item.onclick = () => selectElement(el);
    container.appendChild(item);
  });

  discovered.forEach(el => {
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
    slots[0].textContent = "❔";
    slots[1].textContent = "❔";
  }

  selected.push(el);
  slots[selected.length - 1].textContent = el.emoji;
}

function fuse() {
  const result = document.getElementById("result");

  if (selected.length !== 2) {
    result.textContent = "Choose two elements first!";
    return;
  }

  const key = [selected[0].name, selected[1].name]
    .sort()
    .join("+");

  const discovery = recipes[key];

  if (discovery) {
    playFusionSound();
    result.textContent =
      discovery.emoji + " NEW DISCOVERY: " + discovery.name + "!";

    result.classList.remove("new-discovery");
    void result.offsetWidth;
    result.classList.add("new-discovery");

    for (let i = 0; i < 12; i++) {
      const particle = document.createElement("div");
      particle.className = "particle";
      particle.textContent = ["✨", "⭐", "💥", "🌟"][i % 4];
      particle.style.left = "50%";
      particle.style.top = "50%";
      particle.style.setProperty("--x", (Math.random() * 300 - 150) + "px");
      particle.style.setProperty("--y", (Math.random() * 300 - 150) + "px");
      document.body.appendChild(particle);
      setTimeout(() => particle.remove(), 1000);
    }

    if (!discovered.some(el => el.name === discovery.name)) {
      discovered.push(discovery);
      if (discovered.length === 1) {
        document.getElementById("ach1").textContent = "🏆 🥉 FIRST DISCOVERY";
        
  alert("🥉 FIRST DISCOVERY! Achievement Unlocked!");
        if (discovered.length === 10) 
        document.getElementById("ach2").textContent = "🏆 🥈 DISCOVERY MASTER";{
  alert("🥈 DISCOVERY MASTER! 10 Discoveries!");
       if (discovered.length === 20) {
  alert("🥇 ELEMENT LEGEND! 20 Discoveries!");
}
}
}
      updateLevel();
      showElements();
    }
  } else {
    result.textContent = "✨ No discovery yet! Try another combination.";
  }

  selected = [];
  slots[0].textContent = "❔";
  slots[1].textContent = "❔";
}
showElements();
let xp = 0;
let level = 1;
function updateLevel() {
  xp += 10;

  if (xp >= 50) {
    level++;
    xp -= 50;
  }

  document.getElementById("levelInfo").textContent =
    "⭐ Level: " + level + " | XP: " + xp;
}


const fusionSound = new Audio(
  "https://www.soundjay.com/misc/sounds/magic-chime-02.mp3"
);
function playFusionSound() {
  function playElementSound(element) {
  const audio = new AudioContext();
  const oscillator = audio.createOscillator();
  const gain = audio.createGain();

  const sounds = {
    Fire: 800,
    Water: 400,
    Earth: 200,
    Wind: 1000
  };

  oscillator.frequency.value = sounds[element] || 500;
  oscillator.connect(gain);
  gain.connect(audio.destination);

  oscillator.start();
  oscillator.stop(audio.currentTime + 0.3);
}
  const audio = new AudioContext();
  const oscillator = audio.createOscillator();
  const gain = audio.createGain();

  oscillator.connect(gain);
  gain.connect(audio.destination);

  oscillator.frequency.value = 600;
  oscillator.type = "sine";

  gain.gain.setValueAtTime(0.3, audio.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.01, audio.currentTime + 0.5);

  oscillator.start();
  oscillator.stop(audio.currentTime + 0.5);
}
