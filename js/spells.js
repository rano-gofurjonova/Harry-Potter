// fetch('https://potterapi-fedeperin.vercel.app/en/spells')
// .then(response => response.json())
// .then(data => {
//     console.log(data);
// });

fetch("https://potterapi-fedeperin.vercel.app/en/spells")
  .then((response) => response.json())
  .then((data) => {
    const spellsList = document.getElementById("spells-list");

    data.forEach((spell) => {
      const card = `
        <div class="spell-card">
        <h3>${spell.spell}</h3>
        <p><strong>Effect:</strong> ${spell.use}</p>
        </div>
        `;
      spellsList.insertAdjacentHTML("beforeend", card);
    });
  })
  .catch((error) => {
    console.error("Ошибка при загрузке заклинаний:", error);
  });

  
const searchInput = document.getElementById("spell-search");

searchInput.addEventListener("input", () => {
  const query = searchInput.value.toLowerCase();
  const cards = document.querySelectorAll(".spell-card");

  cards.forEach((card) => {
    const spellName = card.querySelector("h3").textContent.toLowerCase();

    if (spellName.includes(query)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
});

