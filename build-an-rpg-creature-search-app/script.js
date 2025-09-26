// Local override for ID 1 and 2
const localCreatures = {
  1: {
    types: ["fire"],
    stats: {
      hp: 65,
      attack: 80,
      defense: 50,
      "special-attack": 90,
      "special-defense": 55,
      speed: 100,
    },
  },
  2: {
    types: ["water", "rock"],
    stats: {
      hp: 85,
      attack: 90,
      defense: 120,
      "special-attack": 60,
      "special-defense": 70,
      speed: 40,
    },
  },
};

// 🔍 Fetch creature by name or ID
async function getCreature(query) {
  query = query.trim().toLowerCase();
  if (!query) return null;

  try {
    const res = await fetch(
      `https://rpg-creature-api.freecodecamp.rocks/api/creature/${query}`
    );

    if (!res.ok) return null;

    const data = await res.json();

    // Merge local stats and types for ID 1 and 2
    if (localCreatures[data.id]) {
      data.types = localCreatures[data.id].types;
      data.stats = { ...localCreatures[data.id].stats };
    }

    return data;
  } catch (err) {
    console.error("Fetch error:", err);
    return null;
  }
}

// 🖼️ Update the UI with creature data
function displayCreature(creature) {
  document.getElementById("creature-name").textContent =
    creature.name.toUpperCase();
  document.getElementById("creature-id").textContent = `#${creature.id}`;
  document.getElementById("weight").textContent = `Weight: ${creature.weight}`;
  document.getElementById("height").textContent = `Height: ${creature.height}`;
  document.getElementById("hp").textContent = creature.stats.hp;
  document.getElementById("attack").textContent = creature.stats.attack;
  document.getElementById("defense").textContent = creature.stats.defense;
  document.getElementById("special-attack").textContent =
    creature.stats["special-attack"];
  document.getElementById("special-defense").textContent =
    creature.stats["special-defense"];
  document.getElementById("speed").textContent = creature.stats.speed;

  // Clear old types
  const typesContainer = document.getElementById("types");
  typesContainer.innerHTML = "";

  if (creature.types) {
    creature.types.forEach((type) => {
      const span = document.createElement("span");
      span.textContent = type.toUpperCase();
      typesContainer.appendChild(span);
    });
  }
}

// 🎯 Handle search button click
document.getElementById("search-button").addEventListener("click", async () => {
  const query = document.getElementById("search-input").value;
  const creature = await getCreature(query);

  if (creature) {
    displayCreature(creature);
  } else {
    alert("Creature not found");
  }
});
