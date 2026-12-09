import ListTask  from "./listtask";
import AddTask from "./addTask";

function Task() {
  return (
    <div>
      <h1>Task List</h1>
      <AddTask />
      <ListTask />
    </div>
  );
}

export default Task;