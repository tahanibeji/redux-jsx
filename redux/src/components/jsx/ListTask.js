import { useDispatch, useSelector } from "react-redux";
import { removeTache, toggleTache,modifierTache } from "../../redux/tacheSlice"; // adjust the path

function ListTask() {
  const tasks = useSelector((state) => state.tasks);
  const dispatch = useDispatch();

  return (
    <ul>
      {tasks.map((t) => (
        <li key={t.id}>
          <input
            type="checkbox"
            checked={!!t.done}
            onChange={() => dispatch(toggleTache(t.id))}
          />
          <span style={{ textDecoration: t.done ? "line-through" : "none" }}>
            {t.title}
          </span>
          <button onClick={() => dispatch(removeTache(t.id))}>
            Supprimer
          </button>
        </li>
      ))}
    </ul>
  );
}

export default ListTask;