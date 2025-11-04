import React from "react";
import './List.css';

const List = ({ tarefas, removeTarefa }) => {
  return (
    <ul className="todo-list">
      {tarefas.map((tarefa, index) => (
        <li key={index} className="todo-item">
          {tarefa}
          <button onClick={() => removeTarefa(index)} className="remove-btn">Remover</button>
        </li>
      ))}
    </ul>
  );
};

export default List;
