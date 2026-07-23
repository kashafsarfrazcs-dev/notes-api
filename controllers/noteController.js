const Note = require("../models/Note");


// CREATE NOTE
const createNote = async (req, res) => {

    try {

        const note = await Note.create(req.body);

        res.status(201).json(note);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};


// GET ALL NOTES
const getNotes = async (req, res) => {

    try {

        const notes = await Note.find();

        res.status(200).json(notes);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};


// GET SINGLE NOTE
const getNoteById = async (req, res) => {

    try {

        const note = await Note.findById(req.params.id);


        if (!note) {
            return res.status(404).json({
                message:"Note not found"
            });
        }


        res.status(200).json(note);


    } catch(error){

        res.status(500).json({
            message:error.message
        });

    }

};


// UPDATE NOTE
const updateNote = async (req,res)=>{

    try{

        const updatedNote = await Note.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new:true
            }
        );


        if(!updatedNote){
            return res.status(404).json({
                message:"Note not found"
            });
        }


        res.status(200).json(updatedNote);


    }catch(error){

        res.status(500).json({
            message:error.message
        });

    }

};


// DELETE NOTE
const deleteNote = async(req,res)=>{

    try{

        const deletedNote = await Note.findByIdAndDelete(req.params.id);


        if(!deletedNote){
            return res.status(404).json({
                message:"Note not found"
            });
        }


        res.status(200).json({
            message:"Note deleted successfully"
        });


    }catch(error){

        res.status(500).json({
            message:error.message
        });

    }

};



module.exports = {
    createNote,
    getNotes,
    getNoteById,
    updateNote,
    deleteNote
};