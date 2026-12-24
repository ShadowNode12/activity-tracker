import { useEffect, useState } from "react";
import { apiRequest } from "../api/apiRequest";
import useAuth from "./useAuth";
import useProgress from "./useProgress";
import { TaskContext } from "./taskContext";

function sortById(tasks) {
  return [...tasks].sort((first, second) => first.id - second.id);
}

function TaskProvider({ children }) {
  const { auth, logout } = useAuth();
  const { refreshProgress } = useProgress();
  const [tasks, setTasks] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let isCurrent = true;

    async function loadTasks() {
      if (!auth?.token) {
        setTasks([]);
        setError("");
        setIsLoading(false);
        return;
      }

      setTasks([]);
      setError("");
      setIsLoading(true);

      try {
        const allTasks = [];
        let pageNumber = 0;
        let lastPage = false;

        while (!lastPage) {
          const result = await apiRequest(
            "/api/tasks?page=" + pageNumber + "&size=100",
            { token: auth.token },
          );
          allTasks.push(...result.tasks);
          lastPage = result.last;
          pageNumber += 1;
        }

        if (isCurrent) setTasks(sortById(allTasks));
      } catch (loadError) {
        if (loadError.status === 401) logout();
        if (isCurrent) setError(loadError.message);
      } finally {
        if (isCurrent) setIsLoading(false);
      }
    }

    loadTasks();

    return () => {
      isCurrent = false;
    };
  }, [auth?.token, logout]);

  async function createTask(request) {
    try {
      const task = await apiRequest("/api/tasks", {
        method: "POST",
        body: request,
        token: auth?.token,
      });
      setTasks((current) => sortById([...current, task]));
      setError("");
      void refreshProgress();
      return true;
    } catch (requestError) {
      if (requestError.status === 401) logout();
      setError(requestError.message);
      return false;
    }
  }

  async function updateTask(taskId, request) {
    try {
      const updatedTask = await apiRequest("/api/tasks/" + taskId, {
        method: "PUT",
        body: request,
        token: auth?.token,
      });
      setTasks((current) => sortById(current.map(
        (task) => task.id === taskId ? updatedTask : task,
      )));
      setError("");
      void refreshProgress();
      return true;
    } catch (requestError) {
      if (requestError.status === 401) logout();
      setError(requestError.message);
      return false;
    }
  }

  async function deleteTask(taskId) {
    try {
      await apiRequest("/api/tasks/" + taskId, {
        method: "DELETE",
        token: auth?.token,
      });
      setTasks((current) => current.filter((task) => task.id !== taskId));
      setError("");
      void refreshProgress();
      return true;
    } catch (requestError) {
      if (requestError.status === 401) logout();
      setError(requestError.message);
      return false;
    }
  }

  return (
    <TaskContext.Provider value={{ tasks, isLoading, error, createTask, updateTask, deleteTask }}>
      {children}
    </TaskContext.Provider>
  );
}

export default TaskProvider;
