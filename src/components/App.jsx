import { useState } from 'react'
import './App.css'

import Close from '../assets/close.svg'; 

const NoteApp = () => {
  const [noteList, setNoteList] = useState([{ value: "" }]);

  const addNotes = () => {
    const newNoteList=[...noteList];
    newNoteList.push({value:""})
    setNoteList(newNoteList);
  };

  const handleTextChange = (value, index) => {
    const newNoteList = noteList?.map((note, ind) => {
      if (ind === index) {
        return { 
          ...note, 
          value: value 
        };
      }
      return note;
    });
    setNoteList(newNoteList);
  };

  const handleDeleteNote = (index) => {
    const newNoteList = noteList.filter((_, ind) => ind !== index);
    setNoteList(newNoteList);
  };

  return (
    <div id="outerDiv">
      <h1 className="heading">Note App</h1>
      <p className="info-text">Click on a note to write on it</p>
      
      <div className="flex flex-wrap justify-start items-center gap-10 mt-10">
        {noteList.map((note, index) => (
          <div key={index} className="flex flex-col gap-1 relative">
            <label className="text-gray-700">Note {index}</label>
            <textarea
              value={note?.value}
              rows={5}
              cols={12}
              onChange={(event) => handleTextChange(event.target.value, index)}
              className="bg-gray-300 rounded-md p-10 resize-none"
            />
            <div className='absolute top-4 right-[-0.5rem] w-6 h-6 rounded-full bg-red-300 flex items-center justify-center hover:bg-red-600 transition-colors' onClick={() => handleDeleteNote(index)}>
              <img src={Close} alt='X' className='w-4 h-4'/>
            </div>
          </div>
        ))}
        
        <button
          onClick={addNotes}
          className="btn"
        >
          +
        </button>
      </div>
    </div>
  );
};

export default NoteApp;