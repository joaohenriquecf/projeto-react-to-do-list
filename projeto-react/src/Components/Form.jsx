import React, { useState } from "react";
import './Form.css';

const Form = ({ addTarefa }) => {
  const [tarefa, setTarefa] = useState("");

  const handleChange = (e) => {
    setTarefa(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (tarefa) {
      addTarefa(tarefa);
      setTarefa("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="todo-form">
      <input 
        type="text" 
        value={tarefa} 
        onChange={handleChange} 
        placeholder="Adicionar tarefa..." 
        required
      />
      <button type="submit">Adicionar</button>
    </form>
  );
};

export default Form;
