import React, { useState } from 'react';

const Todo = ({ todo, deleteTodo, toggleEdit, updateTodo }) => {
  const [editText, setEditText] = useState(todo.text);

  const handleUpdate = () => {
    if (editText.trim() === '') return;
    updateTodo(todo.id, editText);
  };

  return (
    <div className="todo-item">
      {todo.isEditing ? (
        <>
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleUpdate()}
          />
          <button onClick={handleUpdate}>Save</button>
          <button onClick={() => toggleEdit(todo.id)}>Cancel</button>
        </>
      ) : (
        <>
          <span>{todo.text}</span>
          <div className="btn-group">
            <button onClick={() => toggleEdit(todo.id)}>Edit</button>
            <button onClick={() => deleteTodo(todo.id)}>Delete</button>
          </div>
        </>
      )}
    </div>
  );
};

export default Todo;
