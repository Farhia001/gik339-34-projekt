// Vi importerar sqlite3 med require och lagrar i en varibel.
const sqlite3 = require("sqlite3").verbose();
// Vi väljer att koppla den till .databas.db
const db = new sqlite3.Database("./.databas.db");

// Importera express och lagrar det som varibeln,
const express = require("express");
// sedan skapar vi en server med den varibeln.
const server = express();

server
  // Det betyder att data ska kommunicera i json format
  .use(express.json())
  .use(express.urlencoded({ extended: false }))
  .use((req, res, next) => {
    // Dessa headers bestämmer vem som har tillgång till servern och hur de används.
    res.header("Access-Control-Allow-Origin", "*");
    res.header("Access-Control-Allow-Headers", "*");
    res.header("Access-Control-Allow-Methods", "*");
    // Klar med denna förfrågan fortsätt.
    next();
  });

// Våran server lyssnar mot porten 3000.
server.listen(3000, () => {
  console.log("Server running on http://localhost:3000.....");
});

// Vi har valt endpointen /books och här körs ett GET-metod med den, för att se
server.get("/books", (req, res) => {
  const sql = "SELECT * FROM books"; // Sql-fråga som tar alla böcker
  // Skickar med frågan till sqlite3 och hämtar alla rader.
  db.all(sql, (err, rows) => {
    if (err) {
      // Om fel uppstår, skicka status 500 och felmeddelande
      res.status(500).send(err);
    } else {
      // Skickar tillbaka alla rader som JSON
      res.send(rows);
    }
  });
});

// Här kör vi en POST metod mot /books endpoint som ska skapa ny böcker i gränsnittet.
server.post("/books", (req, res) => {
  const book = req.body; //Hämtar data från klientens request-body
  const sql = `INSERT INTO books(title, author, year, available) VALUES (?,?,?,?)`; // Sql-fråga som skapar böcker.

  db.run(sql, Object.values(book), (err) => {
    if (err) {
      console.log(err);
      // Om fel uppstår, skicka status 500 och felmeddelande
      res.status(500).send(err);
    } else {
      // Skickar till meddlande till klienten för POST-metoden.
      res.send("Boken har lagts till!");
    }
  });
});
// Kör en PUT metod mot /books endpoint som vi använder för att ändra/uppdatera böckerna.
server.put("/books", (req, res) => {
  const bodyData = req.body; //Hämtar data från klientens request-body
  const id = bodyData.id; // Lagrar id från request-body
  const book = {
    title: bodyData.title,
    author: bodyData.author,
    year: bodyData.year,
    available: bodyData.available,
  };
  // Skapar en sträng med kolumner som ska uppdateras
  let updateString = "";
  const columnsArray = Object.keys(book);

  columnsArray.forEach((column, i) => {
    updateString += `${column}="${book[column]}"`;
    if (i !== columnsArray.length - 1) updateString += ",";
  });
  const sql = `UPDATE books SET ${updateString} WHERE id=${id}`;

  db.run(sql, (err) => {
    if (err) {
      console.log(err);
      res.status(500).send(err);
    } else {
      // Skickar meddlande till klienten för PUT-metoden.
      res.send("Boken updaterades");
    }
  });
});
// Kör en annan GET-metod men vi tar up en specifik id/bok.
server.get("/books/:id", (req, res) => {
  //Hämtar data från klientens request-params
  const id = req.params.id;

  const sql = `SELECT * FROM books WHERE id=${id}`;
  db.all(sql, (err, rows) => {
    if (err) {
      console.log(err);
      res.status(500).send(err);
    } else {
      // Skickar en vald rad till klienten
      res.send(rows[0]);
    }
  });
});
// Kör en DELETE-metod för att ta bort objekt.
server.delete("/books/:id", (req, res) => {
  const id = req.params.id;
  // Sql-frågan tar bort en bok med vald id ur bok tabellen.
  const sql = `DELETE FROM books WHERE id = ${id}`;

  db.run(sql, (err) => {
    if (err) {
      console.log(err);
      res.status(500).send(err);
    } else {
      // Skickar meddlande till klienten för DELETE-metoden.
      res.send("Boken är borttagen");
    }
  });
});
