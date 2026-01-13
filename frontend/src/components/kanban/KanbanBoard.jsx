import Column from "./Column";

const columns = ["Pending", "In Progress", "Completed"];

function KanbanBoard() {
  return (
    <div className="kanban-board">
      {columns.map((status) => (
        <Column key={status} status={status} />
      ))}
    </div>
  );
}

export default KanbanBoard;
