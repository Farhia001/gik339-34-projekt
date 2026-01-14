// Skapar varibel för att lagra url som vi valde i backend.
const url = "http://localhost:3000/books";
// denna kör fetchData när sidan har laddats.
window.addEventListener("load", fetchData);
// Hämtar form från html och lagrar i varibel
const bookForm = document.getElementById("bookForm");
// Funktion som håller reda på vilket meddlande som vissa i våran messegeBox.
function showMessage(message) {
  const existing = document.getElementById("messageBox");
  if (existing) existing.remove();

  const messageBox = document.createElement("div");
  messageBox.id = "messageBox";
  messageBox.className =
    "fixed top-5 right-5 z-50 rounded-md bg-white text-black px-4 py-3 text-sm shadow-lg";

  messageBox.textContent = message;

  document.body.appendChild(messageBox);
  // Försvinner efter 3
  setTimeout(() => {
    messageBox.remove();
  }, 3000);
}
// Denna funktion som gör HTTP-anrop och hämtar böckerna från servern med fetch().
function fetchData() {
  fetch(url)
    // Gör om resultat till Javascript objekt
    .then((result) => result.json())
    .then((books) => {
      // Kollar om det finns böcker.
      if (books.length > 0) {
        // Början av HTML för listan med böcker.
        let html = `<ul class="w-3/4 my-3 mx-auto flex flex-wrap gap-2 justify-center">`;
        // Går igenom böckerna och skapar "items" i listan för varje bok.
        books.forEach((book) => {
          html += `<li
          class="bg-${book.available}-200 basis-1/4 text-${book.available}-900 p-2 rounded-md border-2 border-${book.available}-400 flex flex-col justify-between">
          <h3 class="font-extrabold text-md">${book.title}</h3>
          <h4 class="font-medium text-md">Författare:</h4>
          <p class="">${book.author}</p>
          <h4 class="font-medium text-md">År:</h4>
          <p>${book.year}</p>
          <div>
            <button
              class="border border-${book.available}-300 hover:bg-white/100 rounded-md bg-white/50 p-1 text-sm mt-2" onclick="setCurrentBook(${book.id})">
              Ändra
            </button>
            <button class="border border-${book.available}-300 hover:bg-white/100 rounded-md bg-white/50 p-1 text-sm mt-2" onclick="deleteBook(${book.id})">
              Ta bort
            </button>
          </div>
        </li>`;
        });
        html += `</ul>`; // stänger listan

        // Hämtar containern där listan ska visas
        const listContainer = document.getElementById("listContainer");
        listContainer.innerHTML = "";
        // Placera den innan slutet på listan.
        listContainer.insertAdjacentHTML("beforeend", html);
      }
    });
}
// Denna funktion gör så att när vi vill uppdaterar formuläret, hämtas den bok och fylls i formuläret tillfälligt.
function setCurrentBook(id) {
  console.log("current", id);
  fetch(`${url}/${id}`)
    .then((result) => result.json())
    .then((book) => {
      console.log(book);

      bookForm.title.value = book.title;
      bookForm.author.value = book.author;
      bookForm.year.value = book.year;
      bookForm.available.value = book.available;
      // Lagra id i localstorage tillfälligt.
      localStorage.setItem("currentId", book.id);
    });
}
// Tar bort en bok och visar serverns meddelande
function deleteBook(id) {
  console.log("delete", id);

  fetch(`${url}/${id}`, { method: "DELETE" })
    // Läser serverns svar som text.
    .then((response) => response.text())
    // Visar serverns meddelande för metoden DELETE i meddelanderuta.
    .then((message) => showMessage(message))
    .then((result) => fetchData());
}

// Lyssnar på formulärets submit
bookForm.addEventListener("submit", handleSubmit);

// och när har submit händelsen uppfylls skapas eller uppdateras en bok.
function handleSubmit(e) {
  // Stoppar formulärets standardbeteende att ladda om sidan.
  e.preventDefault();
  // Objekt som skickas till servern
  const serverBookObject = {
    title: "",
    author: "",
    year: "",
    available: "",
  };
  // Läser in värderna i formuläret och fyller objektet ovan.
  serverBookObject.title = bookForm.title.value;
  serverBookObject.author = bookForm.author.value;
  serverBookObject.year = bookForm.year.value;
  serverBookObject.available = bookForm.available.value;

  const id = localStorage.getItem("currentId");
  if (id) serverBookObject.id = id;
  // // Skapa ett Request-objekt för fetch (POST och PUT)
  const request = new Request(url, {
    method: serverBookObject.id ? "PUT" : "POST",
    // Skickar innehåll som JSON.
    headers: {
      "content-type": "application/json",
    },
    // Gör till JSON sträng.
    body: JSON.stringify(serverBookObject),
  });
  // Skickar requesten till servern
  fetch(request)
    // Läser serverns svar som text.
    .then((response) => response.text())
    // Visar serverns meddelande för PUT och POST metoden i meddelanderuta.
    .then((message) => showMessage(message))
    .then((response) => {
      // Uppdatera listan av böcker
      fetchData();
      // Tar bort ID från localStorage.
      localStorage.removeItem("currentId");
      // återställer formuläret efter ändring.
      bookForm.reset();
    });
}
