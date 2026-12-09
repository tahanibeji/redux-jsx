import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addUser, removeUser } from "../Redux/usersSlice";
import { useCounterStore } from "../store/useCounterStore"; 


function Users() {
  const users = useSelector((state) => state.users);
  const dispatch = useDispatch();
  const [name, setName] = useState("");
 
  const handleAdd = () => {
    const trimmedName = name.trim();
    if (!trimmedName) return;

    dispatch(addUser({ id: Date.now(), name: trimmedName }));
    setName("");
  };
 
  return (
    <div>
      <input
        type="text"
        placeholder="Nom de l'utilisateur"
        value={name}
        onChange={(event) => setName(event.target.value)}
      />
      <button onClick={handleAdd}>Ajouter</button>
      {users.map((u) => (
        <div key={u.id}>
          <span>{u.name}</span>
          <button onClick={() => dispatch(removeUser(u.id))}>Supprimer</button>
        </div>
      ))}
    </div>
  );
}

 
function Counter() {
  const count = useCounterStore((state) => state.count);
  const increment = useCounterStore((state) => state.increment);
 
  return <button onClick={increment}>Clics : {count}</button>;
}
export default Counter;