import React, { useState } from "react";
import Form from "./Components/Form";
import List from "./Components/List";
import "./App.css";


const App = () => {
  const [tarefas, setTarefas] = useState([]);

  const addTarefa = (tarefa) => {
    setTarefas([...tarefas, tarefa]);
  };

  const removeTarefa = (index) => {
    const updatedTarefas = tarefas.filter((_, i) => i !== index);
    setTarefas(updatedTarefas);
  };

  return (
    <div className="app-container">
      <h1>To Do List</h1>
      <Form addTarefa={addTarefa} />
      <List tarefas={tarefas} removeTarefa={removeTarefa} />
    </div>
  );
};

export default App;
