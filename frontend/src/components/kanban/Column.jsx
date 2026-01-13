import TaskCard from "./TaskCard";

function Column({ status }) {
  return (
    <div className="kanban-column">
      <h3>{status}</h3>
      <TaskCard />
    </div>
  );
}

export default Column;
