import React, { useReducer } from "react";
import "./App.css";

const initialState = [];

function reducer(state, action) {
  switch (action.type) {
    case "add":
      if (action.payload.trim() === "") return state;
      return [
        ...state,
        { id: Date.now(), text: action.payload, completed: false },
      ];

    case "toggle":
      return state.map((todo) =>
        todo.id === action.payload
          ? { ...todo, completed: !todo.completed }
          : todo
      );

    case "delete":
      return state.filter((todo) => todo.id !== action.payload);

    default:
      return state;
  }
}

function App() {
  const [state, dispatch] = useReducer(reducer, initialState);

  const addTodo = () => {
    const input = document.querySelector("input");
    dispatch({ type: "add", payload: input.value });
    input.value = "";
  };

  return (
    <>
      <div className="App">
        <input type="text" placeholder="Enter to-do list" />
        <button onClick={addTodo}>Add</button>

        <ul>
          {state.map((todo) => (
            <li
              key={todo.id}
              style={{
                textDecoration: todo.completed ? "line-through" : "none",
                cursor: "pointer",
              }}
            >
              <span onClick={() => dispatch({ type: "toggle", payload: todo.id })}>
                {todo.text}
              </span>
              <button
                onClick={() => dispatch({ type: "delete", payload: todo.id })}
                style={{ marginLeft: "10px" }}
              > Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

export default App;
