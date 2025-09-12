import { createContext, useState } from "react";
import NoteContext from "./noteContext";


const NoteState=(props)=>{
//     const s1={
//         "name":"Ankit",
//         "class":"4a"
//     }
// const [state, setstate] = useState(s1)
        // const update=()=>{
        //     setTimeout(() => {
        //         setstate({
        //             "name":"Anamika",
        //             "class":"2c"
        //         })
        //     },1000);
    // }

    const noteInitial=[
        {
            "_id": "66bb0377dda054316205cfa71",
            "title": "new note update",
            "description": "pleas access the updated  playlist",
            "tag": "youtube",
            "date": "2024-08-13T06:55:51.139Z",
            "__v": 0
        },
        {
            "_id": "66bb08ede54837a6fff58284c",
            "title": "rach dad poor dad",
            "description": "this is a very helpful book",
            "tag": "personal",
            "date": "2024-08-13T07:19:09.914Z",
            "__v": 0
        }
    ]
    const [notes, setnotes] = useState(noteInitial)

    // Add a note

    const addNote=(title,description,tag)=>{
        console.log("adding a  new note")
        //TODO: API Call
       const  note={
            "_id": "66bb08ede4837a6fff58284c",
            "title": title,
            "description": description,
            "tag": tag,
            "date": "2024-08-13T07:19:09.914Z",
            "__v": 0
        }
        setnotes(notes.concat(note))
    }

    //Delete note

    const deleteNote =(id)=>{
        console.log("deleting a note with id" + id)
        const newNotes = notes.filter((note)=>{return note._id!==id})
        setnotes(newNotes)
    }

    // Edit note

    const editNote =(id,title,description,tag)=>{
        //API Call

        //Logic to edit in client
        for (let index = 0; index < notes.length; index++) {
            const element = notes[index]; 
            if(element._id === id){
                element.title = title
                element.description = description
                element.tag = tag
            }
            
        }
    }
    return(
        <NoteContext.Provider value={{notes,addNote,deleteNote}}>
            {props.children}
        </NoteContext.Provider>
    )
}

export default NoteState