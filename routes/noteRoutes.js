const express = require("express");
const router = express.Router();

const {
    createNote,
    getNotes,
    getNoteById,
    updateNote,
    deleteNote
} = require("../controllers/noteController");


// CREATE
router.post("/", createNote);


// READ ALL
router.get("/", getNotes);


// READ ONE
router.get("/:id", getNoteById);


// UPDATE
router.put("/:id", updateNote);


// DELETE
router.delete("/:id", deleteNote);


module.exports = router;