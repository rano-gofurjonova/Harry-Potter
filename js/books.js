// fetch('https://potterapi-fedeperin.vercel.app/en/books')
//   .then(response => response.json())
//   .then(data => {
//     console.log(data);
//   });

fetch("https://potterapi-fedeperin.vercel.app/en/books")
  .then((response) => response.json())
  .then((data) => {
    const booksList = document.getElementById("books-list");

    data.forEach((book) => {
      const card = `
      <div class="book-card">
      <img src="${book.cover}" alt="">
      <div class="book-info">
      <h3>${book.title}</h3>
      <p>Released: ${book.releaseDate}</p>
      <p>Pages: ${book.pages}</p>
      <p>${book.description}</p>
      </div>
      </div>
      `;
      booksList.insertAdjacentHTML("beforeend", card);
    });
  })
  .catch((error) => {
    console.error("Ошибка при загрузке книг:", error);
  });
