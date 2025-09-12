const express = require("express");
const router = express.Router();
const Note = require('../models/Notes');
const { body, validationResult } = require('express-validator');
const fetchuser = require("../middleware/fetchuser");


//ROUTE-1 Get loggedin user details using: post "/getuser". login require
router.get("/fetchallnotes", fetchuser, async (req, res) => {
    const notes = await Note.find({ user: req.user._id });
    // console.log(notes)
    res.json(notes)
})

//ROUTE-2 Add a new notes using: post "/addnote". login require

router.post("/addnote", fetchuser, [
    body('title', 'Enter a valid title').isLength({ min: 3 }),
    body('description', 'Description must be atleast 5 character').isLength({ min: 5 })
], async (req, res) => {
    try {
        const { title, description, tag } = req.body

        //if there are errors, return bad request and the errors
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() })
        }
        const note = new Note({
            title, description, tag, use: req.user.id
        })
        const savedNote = await note.save()

        res.json(savedNote)
    } catch (error) {
        console.log(error.message)
        res.status(500).send("Internal server error")
    }
})


//ROUTE-3 update and existing note using: post "/updatenote". login require
router.put("/updatenote/:id", fetchuser, async (req, res) => {

    const { title, description, tag } = req.body;
    //Create a new note object
    const newnote = {};
    if (title) { newnote.title = title }
    if (description) { newnote.description = description }
    if (tag) { newnote.tag = tag }

    //Find the note to be updated and update it
    let note = await Note.findById(req.params.id);
    if (!note) { return res.status(404).send("Not Found") }

    // if (note.user.toString !== req.user.id) {
    //     return res.status(401).send("Not Allowed")
    // }

    note = await Note.findByIdAndUpdate(req.params.id, { $set: newnote }, { new: true })
    res.json(note)
})

//ROUTE-3 Delete and existing note using: post "/deletenote". login require
router.delete("/deletenote/:id", fetchuser, async(req, res) => {
    const { title, description, tag } = req.body;

    try {

        //Find the note to be deleted and delete it
        let note = await Note.findById(req.params.id);
        if (!note) { return res.status(400).send("Not Found") }

        //Allow deletion only if user owns this note
        // if (note.user.toString() !== req.user.id) {
        //     return res.status(401).send("Not Allowed")
        // }

        note =await Note.findByIdAndDelete(req.params.id);
        res.json({ "success": "Notes has been deleted", note: note })
    } catch (error) {
        console.log(error.message)
        res.status(500).send("Internal server error")
    }
})


module.exports = router