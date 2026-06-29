import styles from "./TodoCardTasksBox.module.css";
import DoneTaskIcon from "../assets/DoneTaskIcon.svg";
import NotDoneTaskIcon from "../assets/NotDoneTaskIcon.svg";
import TrashIcon from "../assets/Vector-2.svg";

interface Task{
  id:number;
  title:string;
  time:string;
  isDone:boolean;
}

interface TodoCardTasksBoxProps{
  tasks: Task[];
  handleOnDone: (task:Task) => void;
  handleOnTrash: (task:Task) => void;
}

export default function TodoCardTasksBox({
  tasks,
  handleOnDone,
  handleOnTrash,
}:TodoCardTasksBoxProps) {
  return (
    <>
      {tasks.map((task) => (
        <div key={task.id} className={styles.tasksItem}>
          <div>
            <p className={styles.taskTitle}>{task.title}</p>
            <p className={styles.taskTime}>{task.time}</p>
          </div>
          <div className={styles.taskIcons}>
            <button
              className={styles.taskIconBtn}
              onClick={() => handleOnDone(task)}
            >
              <img src={task.isDone ? DoneTaskIcon : NotDoneTaskIcon} alt="" />
            </button>
            <button
              className={styles.taskIconBtn}
              onClick={() => handleOnTrash(task)}
            >
              <img src={TrashIcon} />
            </button>
          </div>
        </div>
      ))}
    </>
  );
}
