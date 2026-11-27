//create server
const express = require("express");
const app = express();

//middleware to turn JSON into JS object
app.use(express.json());

//data in arrays untill we make a database
let books = [
    { id: 1, title: "1984", author: "George Orwell", year: 1949, available: true },
    { id: 2, title: "The Hobbit", author: "J.R.R. Tolkien", year: 1937, available: true },
];

let nextId = 3;

//Get all books
app.get("/books", (req, res) => {
    res.json(books);
});

//Get one book
app.get("/books/:id", (req, res) => {
    const book = books.find((b) => b.id === Number(req.params.id));
    if (!book) {
        return res.status(404).json({ error: "Book not found" });
    }
    res.json(book);
});

//Add a book
app.post("/books", (req, res) => {
    const { title, author, year } = req.body;
    if (!title || !author) {
        return res.status(400).json({ error: "title and author are required" });
    }
    const newBook = { id: nextId, title, author, year, available: true };
    nextId++;
    books.push(newBook);
    res.status(201).json(newBook);
});

//Delete a book
app.delete("/books/:id", (req, res) => {
    //returns the index of the book in the array or -1 if not found
    const index = books.findIndex((b) => b.id === Number(req.params.id));
    if (index === -1) {
        return res.status(404).json({ error: "Book not found" });
    }
    books.splice(index, 1); //removes the book from the array
    res.json({ message: "Book deleted" });
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});