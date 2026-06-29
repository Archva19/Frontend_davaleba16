import { useState } from "react";
import { InitialTasks } from "../InitialTasks.ts";
import TodoAddTaskFn from "./TodoAddTaskFn.tsx";
import TodoCardTasksBox from "./TodoCardTasksBox.tsx";
import styles from "./TodoAddTask.module.css";

interface Task {
  id: number;
  title: string;
  time: string;
  isDone: boolean;
}

export default function TodoAddTask() {
  const [title, setTitle] = useState<string>("");
  const [tasks, setTasks] = useState<Task[]>(InitialTasks);

  function handleOnClick() {
    if (!title.trim()) return;

    const now = new Date();

    const formattedTime = now.toLocaleTimeString("en-GB", {
      hour: "numeric",
      minute: "2-digit",
    });

    const newTask = {
      id: tasks.length > 0 ? tasks[tasks.length - 1].id + 1 : 1,
      title: title,
      time: `Today at ${formattedTime}`,
      isDone: false,
    };

    setTasks([...tasks, newTask]);
    setTitle("");
  }

  function handleOnDone(clickedTask: Task): void {
    let updatedTasks = tasks.map((task) => {
      if (task.id === clickedTask.id) {
        return { ...task, isDone: !task.isDone };
      }
      return task;
    });
    setTasks(updatedTasks);
  }

  function handleOnTrash(trashedTask: Task): void {
    let filteredTasks = tasks.filter((task) => {
      return task.id !== trashedTask.id;
    });
    setTasks(filteredTasks);
  }

  return (
    <>
      <TodoAddTaskFn
        title={title}
        setTitle={setTitle}
        handleOnClick={handleOnClick}
      />
      <div className={styles.todoCardTasksBox}>
        <TodoCardTasksBox
          tasks={tasks}
          handleOnDone={handleOnDone}
          handleOnTrash={handleOnTrash}
        />
      </div>
    </>
  );
}
