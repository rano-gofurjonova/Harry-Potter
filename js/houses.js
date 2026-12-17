// fetch('https://potterapi-fedeperin.vercel.app/en/houses')
//   .then(response => response.json())
//   .then(data => {
//     console.log(data);
//   });

fetch('https://potterapi-fedeperin.vercel.app/en/houses')
  .then(response => response.json())
  .then(data => {
    const housesList = document.getElementById('houses-list');

    data.forEach(house => {
      const card = `
        <div class="house-card" style="border-color: ${house.colors[0]}">
        <div class="card-img" style="background-image: url('img/${house.house.toLowerCase()}.png')"></div>
        <div class="card-info">
          <h2>${house.house}</h2>
          <p><strong>Founder:</strong> ${house.founder}</p>
          <p><strong>Animal:</strong> ${house.animal}</p>
          <p><strong>Colors:</strong> ${house.colors[0]}, ${house.colors[1]}</p>
        </div>
        </div>
      `;
      housesList.insertAdjacentHTML('beforeend', card);
    });
  })
  .catch(error => {
    console.error('Ошибка при загрузке домов:', error);
  });