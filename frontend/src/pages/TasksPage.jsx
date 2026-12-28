import { useMemo, useState } from "react";
import { Check, ChevronLeft, ChevronRight, Plus, X } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import TaskList from "../components/TaskList";
import useTasks from "../context/useTasks";
import usePreferences from "../context/usePreferences";
import { getTodayInAppTimezone } from "../utils/taskDates";
import "./TasksPage.css";

function emptyForm(preferredDate) {
  const today = getTodayInAppTimezone();
  return {
    date: preferredDate && preferredDate <= today ? preferredDate : today,
    taskDescription: "",
    completed: false,
  };
}

function TasksPage() {
  const { tasks, createTask, updateTask, deleteTask } = useTasks();
  const { taskPageSize } = usePreferences();
  const [searchParams, setSearchParams] = useSearchParams();
  const [currentPage, setCurrentPage] = useState(0);
  const [editingTaskId, setEditingTaskId] = useState(null);
  const [form, setForm] = useState(() => emptyForm(searchParams.get("date")));
  const [formError, setFormError] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [taskToDelete, setTaskToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(searchParams.get("new") === "1");
  const today = getTodayInAppTimezone();

  const orderedTasks = useMemo(
    () => [...tasks].sort((first, second) => second.id - first.id),
    [tasks],
  );
  const searchQuery = searchParams.get("q")?.trim() ?? "";
  const matchingTasks = useMemo(() => {
    const query = searchQuery.toLocaleLowerCase();
    return query
      ? orderedTasks.filter((task) => task.taskDescription.toLocaleLowerCase().includes(query))
      : orderedTasks;
  }, [orderedTasks, searchQuery]);
  const totalPages = Math.ceil(matchingTasks.length / taskPageSize);
  const safePage = Math.min(currentPage, Math.max(totalPages - 1, 0));
  const visibleTasks = matchingTasks.slice(safePage * taskPageSize, (safePage + 1) * taskPageSize);
  const completedCount = tasks.filter((task) => task.completed).length;
  const pendingCount = tasks.length - completedCount;

  function openNewForm() {
    setEditingTaskId(null);
    setForm(emptyForm(searchParams.get("date")));
    setFormError("");
    setIsFormOpen(true);
    if (searchParams.has("new")) setSearchParams({});
  }

  function closeForm(clearSearch = false) {
    setIsFormOpen(false);
    setEditingTaskId(null);
    setForm(emptyForm());
    setFormError("");
    if (searchParams.has("new") || searchParams.has("date")) {
      const nextParams = new URLSearchParams(searchParams);
      nextParams.delete("new");
      nextParams.delete("date");
      if (clearSearch) nextParams.delete("q");
      setSearchParams(nextParams);
    }
  }

  function editTask(task) {
    setEditingTaskId(task.id);
    setForm({
      date: task.date,
      taskDescription: task.taskDescription,
      completed: task.completed,
    });
    setFormError("");
    setIsFormOpen(true);
  }

  async function submitTask(event) {
    event.preventDefault();

    const taskDescription = form.taskDescription.trim();
    if (!taskDescription) {
      setFormError("Enter a task description before saving.");
      return;
    }
    if (form.date > today) {
      setFormError("The backend accepts task dates up to today only.");
      return;
    }

    setFormError("");
    setIsSaving(true);
    const request = {
      date: form.date,
      taskDescription,
      completed: form.completed,
    };

    try {
      const isNewTask = editingTaskId === null;
      const saved = isNewTask
        ? await createTask(request)
        : await updateTask(editingTaskId, request);

      if (!saved) {
        setFormError("The task could not be saved. Check the message above and try again.");
        return;
      }

      if (isNewTask) {
        setCurrentPage(0);
      }
      closeForm(isNewTask && Boolean(searchQuery));
    } finally {
      setIsSaving(false);
    }
  }

  async function toggleTask(task) {
    await updateTask(task.id, {
      date: task.date,
      taskDescription: task.taskDescription,
      completed: !task.completed,
    });
  }

  function removeTask(task) {
    setTaskToDelete(task);
  }

  async function confirmDelete() {
    if (!taskToDelete) return;
    setIsDeleting(true);
    const deleted = await deleteTask(taskToDelete.id);
    setIsDeleting(false);
    if (deleted) setTaskToDelete(null);
  }


  return (
    <section className="tasks-page">
      <div className="tasks-page-heading">
        <div>
          <p className="eyebrow">YOUR WORK</p>
          <h1>My Tasks</h1>
          <p className="tasks-page-subtitle">Keep your task list clear and manageable.</p>
        </div>
        <button className="quick-capture" onClick={openNewForm} type="button"><Plus size={15} /> Add a task</button>
      </div>

      <div className="task-count-strip">
        <div><span>All tasks</span><strong>{tasks.length}</strong></div>
        <div><span>Incomplete</span><strong>{pendingCount}</strong></div>
        <div><span>Completed</span><strong>{completedCount}</strong></div>
      </div>

      {isFormOpen && (
        <form className="task-form-panel" onSubmit={submitTask}>
          <div className="task-form-heading">
            <div>
              <p className="eyebrow">{editingTaskId === null ? "NEW TASK" : "EDIT TASK"}</p>
              <h2>{editingTaskId === null ? "What needs to get done?" : "Update your task"}</h2>
            </div>
            <button aria-label="Close task form" className="icon-button" onClick={closeForm} type="button"><X size={17} /></button>
          </div>

          <label className="form-field description-field">
            <span>Task description <small>Required · up to 500 characters</small></span>
            <textarea
              autoFocus
              maxLength={500}
              onChange={(event) => setForm({ ...form, taskDescription: event.target.value })}
              placeholder="Describe one task…"
              required
              rows={3}
              value={form.taskDescription}
            />
            <small className="character-count">{form.taskDescription.length}/500</small>
          </label>

          <div className="task-form-options">
            <label className="form-field date-field">
              <span>Task date <small>Today or earlier</small></span>
              <input
                max={today}
                onChange={(event) => setForm({ ...form, date: event.target.value })}
                required
                type="date"
                value={form.date}
              />
            </label>
            <label className="completed-field">
              <input
                checked={form.completed}
                onChange={(event) => setForm({ ...form, completed: event.target.checked })}
                type="checkbox"
              />
              <span><Check size={13} /></span>
              Completed
            </label>
          </div>

          {formError && <p className="task-form-error" role="alert">{formError}</p>}

          <div className="task-form-actions">
            <button className="cancel-button" onClick={closeForm} type="button">Cancel</button>
            <button className="save-task-button" disabled={isSaving} type="submit">{isSaving ? "Saving…" : editingTaskId === null ? "Create task" : "Save changes"}</button>
          </div>
        </form>
      )}

      <div className="task-list-panel">
        <div className="task-list-heading">
          <div>
            <h2>{searchQuery ? "Search results" : "All tasks"}</h2>
            <p>{searchQuery ? `${matchingTasks.length} matching tasks` : `${tasks.length} ${tasks.length === 1 ? "task" : "tasks"} in your list`}</p>
          </div>
          <span className="page-size-label">{taskPageSize} per page</span>
        </div>

        <TaskList
          emptyMessage={searchQuery ? `No tasks match “${searchQuery}”.` : "No tasks yet. Add one task to get started."}
          onDelete={removeTask}
          onEdit={editTask}
          onToggle={toggleTask}
          tasks={visibleTasks}
        />

        <div className="task-pagination">
          <span>{matchingTasks.length === 0 ? "No tasks" : `Page ${safePage + 1} of ${totalPages}`}</span>
          <div>
            <button
              aria-label="Previous task page"
              disabled={safePage === 0}
              onClick={() => setCurrentPage(safePage - 1)}
              type="button"
            ><ChevronLeft size={16} /> Previous</button>
            <button
              aria-label="Next task page"
              disabled={matchingTasks.length === 0 || safePage >= totalPages - 1}
              onClick={() => setCurrentPage(safePage + 1)}
              type="button"
            >Next <ChevronRight size={16} /></button>
          </div>
        </div>
      </div>
      {taskToDelete && (
        <div className="delete-dialog-backdrop">
          <section
            aria-describedby="delete-task-description"
            aria-labelledby="delete-task-title"
            aria-modal="true"
            className="delete-task-dialog"
            role="dialog"
          >
            <span className="delete-dialog-icon"><X size={18} /></span>
            <p className="eyebrow">DELETE TASK</p>
            <h2 id="delete-task-title">Remove this task?</h2>
            <p id="delete-task-description">“{taskToDelete.taskDescription}” will be permanently removed from your task list.</p>
            <div className="delete-dialog-actions">
              <button className="cancel-button" disabled={isDeleting} onClick={() => setTaskToDelete(null)} type="button">Keep task</button>
              <button className="confirm-delete-button" disabled={isDeleting} onClick={confirmDelete} type="button">
                {isDeleting ? "Deleting…" : "Delete task"}
              </button>
            </div>
          </section>
        </div>
      )}
    </section>
  );
}

export default TasksPage;


