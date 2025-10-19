// importa o middleware que valida o título antes de criar/atualizar um livro
const validateTitle = require("../middlewares/validateTitle");
// importa o controller com as funções de CRUD de livros
const bookController = require("../controllers/bookController");
// importa o model mongoose do livro (Book), para conversar com o mongoDB
const Book = require("../models/book");
// carrega o módulo do express
const express = require('express');
// cria um roteador isolado para definir as rotas deste módulo
const router = express.Router();

router.post("/books", validateTitle, bookController.createBook);
router.get("/books", bookController.listBooks);
router.get("/books/:id", bookController.listBookbyId);  // <-- corrigido (b minúsculo)
router.patch("/books/:id", bookController.updateBook);
router.delete("/books/:id", bookController.deleteBook); // <-- faltava a barra "/"

module.exports = router;
