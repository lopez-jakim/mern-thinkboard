import note from "../models/Note.js";

export async function getAllNotes(request, response) {
    try {
        const notes = await note.findAll();
        response.status(200).json(notes);
    } catch(error) {
        console.error("Error in getAllNotes controller", error);
        response.status(500).json({message: "Internal server error!"});
    }
}

export async function getNoteById(request, response) {
    try {
        const getNoteById = await note.findByPk(request.params.id);

        if(!getNoteById) {
            return response.status(404).json({message: "Note not found!"});
        }

        response.json(getNoteById);
    } catch(error) {
        console.error("Error in getNoteById controller", error);
        response.status(500).json({message: "Internal server error!"});
    }
}

export async function createNote (request, response) {
    try {
        const {title, content} = request.body;
        const newNote = await note.create({title, content});

        response.status(201).json({message: "Note created successfully!", note: newNote});
    } catch(error) {
        console.error("Error in createNote controller", error);
        response.status(500).json({message: "Internal server error!"});
    }
}

export async function updateNote (request, response) {
    try {
        const {title, content} = request.body;
        // Sequelize's update() method
        const [updatedRows] = await note.update(
            {title, content},
            {where: {id: request.params.id}}
        );

        if (!updatedRows) {
            return response.status(404).json({message: "Note not found!"});
        }

        const updatedNote = await note.findByPk(request.params.id);

        response.status(200).json({message: "Note updated successfully!", 
            note: updatedNote
        });
    } catch(error) {
        console.error("Error in updateNote controller", error);
        response.status(500).json({message: "Internal server error!"});
    }
}

export async function deleteNote (request, response) {
    try {
        const deletedNote = await note.destroy(
            {where: {id: request.params.id}}
        );

        if(!deletedNote) {
            return response.status(404).json({message: "Note not found!"});
        }

        response.status(200).json({message: "Note deleted successfully!"});
    } catch(error) {
        console.error("Error in deleteNote controller", error);
        response.status(500).json({message: "Internal server error!"});
    }
}