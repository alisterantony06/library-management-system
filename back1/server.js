const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/add-book", (req, res) => {
  const { title, author } = req.body;
  db.query(
    "INSERT INTO books (title, author) VALUES (?, ?)",
    [title, author],
    () => res.send("Book Added")
  );
});

app.get("/books", (req, res) => {
  db.query("SELECT * FROM books", (err, result) => {
    res.json(result);
  });
});

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
app.delete("/delete-book/:id", (req, res) => {
  const bookId = req.params.id;

  db.query(
    "DELETE FROM books WHERE id = ?",
    [bookId],
    () => res.send("Book Deleted")
  );
});
app.put("/update-book/:id", (req, res) => {
  const bookId = req.params.id;
  const { title, author } = req.body;

  db.query(
    "UPDATE books SET title = ?, author = ? WHERE id = ?",
    [title, author, bookId],
    () => res.send("Book Updated")
  );
});
