import React,{useContext} from 'react'
import noteContext from "../context/notes/noteContext"
// import Notes from './Notes';

const Noteitem = (props) => {
    const context = useContext(noteContext);
    const {deleteNote} = context
    const { note } = props;
    return (
        <div className='col-md-3'>
            <div className="card my-3">
                <div className="card-body ">
                    <div className="d-flex">
                    <h5 className="card-title">{note.title}</h5>
                    <i className="ri-delete-bin-6-line" onClick={deleteNote}></i>
                    <i className="ri-edit-2-fill"></i>
                    </div>
                </div>
                <p className="card-text">{note.description}</p>
                <a href="#" className="btn btn-primary">Go somewhere</a>
            </div>

        </div>
    )
}

export default Noteitem
