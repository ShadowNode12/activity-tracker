import { Check, Pencil, Trash2 } from "lucide-react";
import { formatTaskDate } from "../utils/taskDates";

function TaskList({ tasks, onToggle, onEdit, onDelete, emptyMessage, showActions = true }) {
  if (tasks.length === 0) {
    return <div className="task-empty-state">{emptyMessage}</div>;
  }

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <article className={`task-row ${task.completed ? "is-complete" : ""}`} key={task.id}>
          <button
            aria-label={task.completed ? `Mark ${task.taskDescription} incomplete` : `Mark ${task.taskDescription} complete`}
            className="task-completion-toggle"
            onClick={() => onToggle(task)}
            type="button"
          >
            {task.completed && <Check size={14} strokeWidth={2.5} />}
          </button>
          <div className="task-row-copy">
            <p>{task.taskDescription}</p>
            <time dateTime={task.date}>{formatTaskDate(task.date)}</time>
          </div>
          <span className={`task-status ${task.completed ? "complete" : "pending"}`}>
            {task.completed ? "Completed" : "Incomplete"}
          </span>
          {showActions && (
            <div className="task-row-actions">
              <button aria-label={`Edit ${task.taskDescription}`} onClick={() => onEdit(task)} type="button"><Pencil size={15} /></button>
              <button aria-label={`Delete ${task.taskDescription}`} onClick={() => onDelete(task)} type="button"><Trash2 size={15} /></button>
            </div>
          )}
        </article>
      ))}
    </div>
  );
}

export default TaskList;
