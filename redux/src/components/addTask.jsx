// src/components/addtask.jsx
import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTache } from "../redux/tacheSlice";

function AddTask() {
  const [title, setTitle] = useState("");
  const dispatch = useDispatch();

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!title.trim()) return;

    dispatch(addTache({
      id: Date.now(),
      title: title.trim(),
    }));
    setTitle("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        placeholder="Nouvelle tâche"
      />
      <button type="submit">Ajouter</button>
    </form>
  );
}

export default AddTask;