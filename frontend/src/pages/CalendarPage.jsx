import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { Link } from "react-router-dom";
import TaskList from "../components/TaskList";
import useTasks from "../context/useTasks";
import { formatTaskDate, getTodayInAppTimezone } from "../utils/taskDates";
import "./CalendarPage.css";

const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function dateKey(year, month, day) {
  return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

function monthStart(date) {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

function CalendarPage() {
  const { tasks, updateTask } = useTasks();
  const today = getTodayInAppTimezone();
  const [visibleMonth, setVisibleMonth] = useState(() => monthStart(new Date(`${today}T00:00:00`)));
  const [selectedDate, setSelectedDate] = useState(today);
  const year = visibleMonth.getFullYear();
  const month = visibleMonth.getMonth();
  const monthTitle = new Intl.DateTimeFormat(undefined, { month: "long", year: "numeric" }).format(visibleMonth);

  const tasksByDate = useMemo(() => {
    const result = {};
    for (const task of tasks) {
      result[task.date] ??= [];
      result[task.date].push(task);
    }
    return result;
  }, [tasks]);

  const calendarDays = useMemo(() => {
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const mondayOffset = (new Date(year, month, 1).getDay() + 6) % 7;
    const cellCount = Math.ceil((mondayOffset + daysInMonth) / 7) * 7;

    return Array.from({ length: cellCount }, (_, index) => {
      const dayNumber = index - mondayOffset + 1;
      const cellDate = new Date(year, month, dayNumber);
      return {
        day: cellDate.getDate(),
        date: dateKey(cellDate.getFullYear(), cellDate.getMonth(), cellDate.getDate()),
        inMonth: cellDate.getMonth() === month,
      };
    });
  }, [month, year]);

  const selectedTasks = tasksByDate[selectedDate] ?? [];
  const completedSelected = selectedTasks.filter((task) => task.completed).length;
  const canAddTask = selectedDate <= today;

  function moveMonth(amount) {
    const nextMonth = new Date(year, month + amount, 1);
    setVisibleMonth(nextMonth);
    setSelectedDate(dateKey(nextMonth.getFullYear(), nextMonth.getMonth(), 1));
  }

  function showToday() {
    setVisibleMonth(monthStart(new Date(`${today}T00:00:00`)));
    setSelectedDate(today);
  }

  function toggleTask(task) {
    updateTask(task.id, {
      date: task.date,
      taskDescription: task.taskDescription,
      completed: !task.completed,
    });
  }

  return (
    <section className="calendar-page">
      <header className="calendar-page-heading">
        <div>
          <p className="eyebrow">YOUR SCHEDULE</p>
          <h1>Calendar</h1>
          <p>See your tasks by the date you recorded them.</p>
        </div>
        <button className="calendar-today-button" onClick={showToday} type="button">Today</button>
      </header>

      <div className="calendar-layout">
        <section className="month-panel" aria-label={`${monthTitle} task calendar`}>
          <header className="month-heading">
            <h2>{monthTitle}</h2>
            <div className="month-controls">
              <button aria-label="Previous month" onClick={() => moveMonth(-1)} type="button"><ChevronLeft size={17} /></button>
              <button aria-label="Next month" onClick={() => moveMonth(1)} type="button"><ChevronRight size={17} /></button>
            </div>
          </header>

          <div className="calendar-grid">
            {weekdays.map((weekday) => <div className="calendar-weekday" key={weekday}>{weekday}</div>)}
            {calendarDays.map((cell) => {
              const dayTasks = tasksByDate[cell.date] ?? [];
              const isSelected = cell.date === selectedDate;
              const isToday = cell.date === today;

              return (
                <button
                  aria-label={`${formatTaskDate(cell.date)}${dayTasks.length ? `, ${dayTasks.length} tasks` : ""}`}
                  aria-pressed={isSelected}
                  className={`calendar-day ${cell.inMonth ? "" : "outside-month"} ${isSelected ? "selected" : ""} ${isToday ? "today" : ""}`}
                  key={cell.date}
                  onClick={() => {
                    setSelectedDate(cell.date);
                    if (!cell.inMonth) {
                      setVisibleMonth(monthStart(new Date(`${cell.date}T00:00:00`)));
                    }
                  }}
                  type="button"
                >
                  <span className="calendar-day-number">{cell.day}</span>
                  {dayTasks.length > 0 && (
                    <span className="calendar-day-markers" aria-hidden="true">
                      {dayTasks.slice(0, 3).map((task) => <i className={task.completed ? "done" : "pending"} key={task.id} />)}
                      {dayTasks.length > 3 && <small>+{dayTasks.length - 3}</small>}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
          <div className="calendar-legend"><span><i className="pending" /> Incomplete</span><span><i className="done" /> Completed</span></div>
        </section>

        <aside className="selected-day-panel">
          <div className="selected-day-heading">
            <div>
              <p className="eyebrow">SELECTED DATE</p>
              <h2>{formatTaskDate(selectedDate)}</h2>
              <p>{selectedTasks.length} {selectedTasks.length === 1 ? "task" : "tasks"} · {completedSelected} completed</p>
            </div>
            {canAddTask && (
              <Link className="calendar-add-button" to={`/tasks?new=1&date=${selectedDate}`} aria-label="Add a task for selected date">
                <Plus size={16} />
              </Link>
            )}
          </div>

          {!canAddTask && <p className="calendar-future-note">Tasks can be dated today or earlier.</p>}

          <TaskList
            emptyMessage="No tasks recorded for this date."
            onToggle={toggleTask}
            showDate={false}
            showActions={false}
            tasks={selectedTasks}
          />
          {canAddTask && <Link className="calendar-add-text" to={`/tasks?new=1&date=${selectedDate}`}><Plus size={14} /> Add task on this date</Link>}
        </aside>
      </div>
    </section>
  );
}

export default CalendarPage;
