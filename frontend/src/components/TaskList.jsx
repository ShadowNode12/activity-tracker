import { Check, Pencil, Trash2 } from "lucide-react";
import { formatTaskDate, getTodayInAppTimezone } from "../utils/taskDates";

function TaskList({ tasks, onToggle, onEdit, onDelete, emptyMessage, showActions = true, showDate = true }) {
  const today = getTodayInAppTimezone();

  if (tasks.length === 0) {
    return <div className="task-empty-state">{emptyMessage}</div>;
  }

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <article className={`task-row ${task.completed ? "is-complete" : ""} ${task.date < today ? "is-locked" : ""}`} key={task.id}>
          <button
            aria-label={task.date < today ? `${task.taskDescription} is locked because its date has passed` : task.completed ? `Mark ${task.taskDescription} incomplete` : `Mark ${task.taskDescription} complete`}
            className="task-completion-toggle"
            disabled={task.date < today}
            onClick={() => onToggle(task)}
            title={task.date < today ? "Past tasks can no longer be changed" : undefined}
            type="button"
          >
            {task.completed && <Check size={14} strokeWidth={2.5} />}
          </button>
          <div className="task-row-copy">
            <p>{task.taskDescription}</p>
            {showDate && <time dateTime={task.date}>{formatTaskDate(task.date)}</time>}
          </div>
          {task.completed && <span className="task-status complete">Completed</span>}
          {task.date < today && <span className="task-locked-label">Past task · locked</span>}
          {showActions && (
            <div className="task-row-actions">
              {task.date >= today && <button aria-label={`Edit ${task.taskDescription}`} onClick={() => onEdit(task)} type="button"><Pencil size={15} /></button>}
              <button aria-label={`Delete ${task.taskDescription}`} onClick={() => onDelete(task)} type="button"><Trash2 size={15} /></button>
            </div>
          )}
        </article>
      ))}
    </div>
  );
}

export default TaskList;
