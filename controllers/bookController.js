
const Book = require("../models/book");

const createBook = async (req, res) => {
    try {
        const { title, author, year, genre } = req.body;
        const newBook = new Book({ title, author, year, genre });
        await newBook.save();
        res.status(201).json(newBook);
    } catch (err) {
        res.status(500).json({ error: "erro ao criar livro" });
    }
};
//lista de livros
const listBooks = async (req, res) => {
    try {
        let query = {};
        if (req.query.title) {
            query.title = { $regex: req.query.title, $options: "i" };
        }
        if (req.query.author) {   
            query.author = req.query.author;
        }
        const books = await Book.find(query);  
        res.json(books);
    } catch (err) {
        res.status(500).json({ error: "erro ao buscar livros" });
    }
};

const listBookbyId = async (req, res, next) => {
    try {
        const { id } = req.params;
        const book = await Book.findById(id);

        if (!book) {
            return res.status(404).json({ error: "livro não encontrado" });
        }
        res.json(book);
    } catch (err) {
        next(err);
    }
};

const updateBook = async (req, res) => {  
    try {
        const { id } = req.params;
        const updates = req.body;
        const options = { new: true, runValidators: true };
        const updatedBook = await Book.findByIdAndUpdate(id, updates, options);

        if (!updatedBook)
            return res.status(404).json({ error: "livro não encontrado" });

        res.json(updatedBook);
    } catch (err) {
        res.status(500).json({ error: "Erro ao atualizar livro" });
    }
};

const deleteBook = async (req, res) => {
    try {
        const { id } = req.params;
        const deletedBook = await Book.findByIdAndDelete(id);

        if (!deletedBook)
            return res.status(404).json({ error: "livro não encontrado" });

        res.json({ message: "livro excluído com sucesso" });
    } catch (err) {
        res.status(500).json({ error: "erro ao excluir livro" });
    }
};

module.exports = { createBook, listBooks, listBookbyId, updateBook, deleteBook };
