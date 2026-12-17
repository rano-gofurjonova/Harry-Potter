// fetch('https://potterapi-fedeperin.vercel.app/en/characters')
// .then(response => response.json())
// .then(data => {
//   console.log(data);
// });

fetch("https://potterapi-fedeperin.vercel.app/en/characters")
  .then((response) => response.json())
  .then((data) => {
    const charactersList = document.getElementById("characters-list");

    data.forEach((character) => {
      const card = `
      <div class="character-card">
      <img src="${character.image}" alt="">
      <h3>${character.fullName}</h3>
      <p>${character.hogwartsHouse}</p>
      <p>Born: ${character.birthdate}</p>
      <p>Actor: ${character.interpretedBy}</p>
      </div>
      `;
      charactersList.insertAdjacentHTML("beforeend", card);
    });
  })
  .catch((error) => {
    console.error("Ошибка при загрузке персонажей:", error);
  });
