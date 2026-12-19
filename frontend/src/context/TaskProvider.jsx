import { useRef, useState } from "react";
import { initialTasks } from "../data/initialTasks";
import { TaskContext } from "./taskContext";

function sortById(tasks) {
  return [...tasks].sort((first, second) => first.id - second.id);
}

function TaskProvider({ children }) {
  const [tasks, setTasks] = useState(() => sortById(initialTasks));
  const nextId = useRef(initialTasks.reduce((highest, task) => Math.max(highest, task.id), 0) + 1);

  function createTask(request) {
    const task = {
      id: nextId.current,
      date: request.date,
      taskDescription: request.taskDescription.trim(),
      completed: request.completed,
    };

    nextId.current += 1;
    setTasks((currentTasks) => sortById([...currentTasks, task]));
  }

  function updateTask(taskId, request) {
    setTasks((currentTasks) => sortById(currentTasks.map((task) => {
      if (task.id !== taskId) return task;

      return {
        id: task.id,
        date: request.date,
        taskDescription: request.taskDescription.trim(),
        completed: request.completed,
      };
    })));
  }

  function deleteTask(taskId) {
    setTasks((currentTasks) => currentTasks.filter((task) => task.id !== taskId));
  }

  return (
    <TaskContext.Provider value={{ tasks, createTask, updateTask, deleteTask }}>
      {children}
    </TaskContext.Provider>
  );
}

export default TaskProvider;
