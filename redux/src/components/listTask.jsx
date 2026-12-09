// src/components/listtask.jsx
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  removeTache,
  toggleTache,
  modifierTache,
} from "../redux/tacheSlice";

function ListTask() {
  const dispatch = useDispatch();
  const tasks = useSelector((state) => state.tasks ?? []);
  const [filter, setFilter] = useState("all");
  const [editingId, setEditingId] = useState(null);
  const [title, setTitle] = useState("");

  const filteredTasks = tasks.filter((task) => {
    if (filter === "completed") return task.completed;
    if (filter === "notCompleted") return !task.completed;
    return true;
  });

  const saveModification = (id) => {
    if (!title.trim()) return;
    dispatch(modifierTache({ id, title: title.trim() }));
    setEditingId(null);
  };

  return (
    <div>
      <select value={filter} onChange={(event) => setFilter(event.target.value)}>
        <option value="all">Toutes</option>
        <option value="completed">Terminées</option>
        <option value="notCompleted">Non terminées</option>
      </select>

      <ul>
        {filteredTasks.map((task) => (
          <li key={task.id}>
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => dispatch(toggleTache(task.id))}
            />

            {editingId === task.id ? (
              <>
                <input
                  value={title}
                  onChange={(event) => setTitle(event.target.value)}
                />
                <button onClick={() => saveModification(task.id)}>
                  Enregistrer
                </button>
              </>
            ) : (
              <>
                <span
                  style={{
                    textDecoration: task.completed ? "line-through" : "none",
                  }}
                >
                  {task.title}
                </span>
                <button
                  onClick={() => {
                    setEditingId(task.id);
                    setTitle(task.title);
                  }}
                >
                  Modifier
                </button>
              </>
            )}

            <button onClick={() => dispatch(removeTache(task.id))}>
              Supprimer
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ListTask;