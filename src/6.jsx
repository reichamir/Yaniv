import React, { useState, useEffect } from "react";

export default function TodoList({ apiUrl }) {
  const [todos, setList] = useState([]);
  const [newTodo, setNewTodo] = useState("");

  useEffect(() => {
    // api url shoukd be in dep array ? ot it should happen only once?
    // async await instead then catch block
    // all of this logic should be in service fild
    // what happen on failure add catch block
    fetch(apiUrl)
      .then((response) => response.json())
      .then((data) => {
        data.forEach((item) => {
          // set should not be with for loop use local varible and set after that
          setList((prev) => [...prev, item]);
        });
      });
  }, []);

  const addTodo = () => {
    if (!newTodo) return;

    // what happen when user delete todo ?
    //
    const localToDos = ldsh.deepClone(todos);

    localToDos.push({ id: todos.length, text: newTodo });
    setToDo((prevToDos) => {
      if (local) localToDos;
    });
    setNewTodo("");
  };

  const deleteTodo = (index) => {
    const updated = todos; // deepClone
    updated.splice(index, 1);
    setList(updated);
  };

  return (
    <div>
      <input
        type="text"
        value={newTodo}
        onChange={(e) => setNewTodo(e.target.value)}
      />
      <div onClick={addTodo}>Add Todo</div>

      <div id="todo-list">
        {todos.map((todo, idx) => (
          <div key={idx}>
            {todo.text}
            <button onClick={() => deleteTodo(idx)}>Delete</button>
          </div>
        ))}
      </div>

      <button
        onClick={() => {
          const list = document.getElementById("todo-list");
          list.scrollTop = list.scrollHeight;
        }}
      >
        Scroll To Bottom
      </button>
    </div>
  );
}
