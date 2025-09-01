
import './App.css';
import {useState, useEffect } from 'react';

import DateTime from './components/DateTime';

const todokey = 'todos';

function App() {
  const [todo, settodo] = useState(""); 
  const [Todos, setTodos] = useState(() => {
  const storedTodos = localStorage.getItem(todokey);
  if (storedTodos) {
    try {
      return JSON.parse(storedTodos);
    } catch (error) {
      console.error("Failed to parse todos from localStorage", error);
      setTodos([]); // fallback
    }
  }
  return []; //if nothing is there
}); //state of array to render all the tas//state to put the task inks

  const [editIndex, setEditIndex] = useState(-1);
 

// Save todos to local storage on change
useEffect(() => {
  localStorage.setItem(todokey, JSON.stringify(Todos));
}, [Todos]);

  const handleAdd = () => {
    if (todo.trim() !== "") {
      setTodos([...Todos, { todo: todo, isComplete: false }]);
      settodo("");
    }
  };
  const handleKeyDown = (e) => {
  if (e.key === "Enter") {
    e.preventDefault(); // stop default form submit
    handleAdd();
  }
};

  const  handleclear =()=>{
    setTodos([]);
     localStorage.removeItem(todokey); //remove from local storage also
  }

  const handleDelete = (index) => {
    const newTodos = Todos.filter((_, idx) => idx !== index); //eliminating the deleting index and returing everything else.
    setTodos(newTodos);
  };

  const handleEdit = (index) => {
    settodo(Todos[index].todo);
    setEditIndex(index);
  };

  const handleComplete = (index) => {
    const updatedTodos = [...Todos];
    updatedTodos[index].isComplete = !updatedTodos[index].isComplete;
    setTodos(updatedTodos);
  };

  const handleUpdate = () => {
    if (todo.trim() !== "") {
      const updatedTodos = [...Todos];
      updatedTodos[editIndex].todo = todo;
      setTodos(updatedTodos);
      settodo("");
      setEditIndex(-1);
    }
  };

  const handleCancel = () => {
    settodo("");
    setEditIndex(-1);
  };

  const handlechange = (e) => {
    settodo(e.target.value);
  };



  return (
    <>
    
      <div className="container my-5 p-4 rounded border border-dark bg-light">
        <div className="addtodo text-center mb-4">
          <h2 className="text-success mb-3">Add Your Task</h2>
              <DateTime/>
          <div className="input-group mb-3 w-75 mx-auto">
            <input
              onChange={handlechange}
              onKeyDown={handleKeyDown} 
              value={todo}
              type="text"
              className="form-control"
              placeholder="Enter your task"
            />
            {editIndex === -1 ? (
              <button onClick={handleAdd} className="btn btn-primary">ADD</button>
            ) : (
              <>
                <button onClick={handleUpdate} className="btn btn-success">UPDATE</button>
                <button onClick={handleCancel} className="btn btn-secondary ms-2">CANCEL</button>
              </>
            )}
          </div>
        </div>

        <div className="d-flex flex-column align-items-center">
          {Todos.length === 0 ? (
            <p className="text-muted">No tasks added yet!</p>
          ) : (
            Todos.map((item, index) => (
              <div key={index} className="d-flex justify-content-between align-items-center border rounded p-3 mb-2 w-75 bg-white shadow-sm">
                <div className="d-flex align-items-center">
                  <input
                    type="checkbox"
                    className="form-check-input me-3"
                    checked={item.isComplete}
                    onChange={() => handleComplete(index)}
                  />
                  <span className={item.isComplete ? "text-decoration-line-through text-muted" : "fw-bold"}>
                    {item.todo}
                  </span>
                </div>
                <div>
                  <button onClick={() => handleEdit(index)} className="btn btn-outline-info btn-sm me-2">EDIT</button>
                  <button onClick={() => handleDelete(index)} className="btn btn-outline-danger btn-sm">DELETE</button>
                  
                </div>
             
              </div>
            ))
           
          )}
             {Todos.length ===0 ? null : (
               <button onClick={() => handleclear()} className="btn btn-outline-danger btn-sm">CLEAR ALL</button>)} 
        </div>
      </div>
    </>
  );
}

export default App;
