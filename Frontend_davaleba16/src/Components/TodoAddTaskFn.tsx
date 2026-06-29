import styles from "./TodoAddTaskFn.module.css";
import DoneTaskIcon from "../assets/DoneTaskIcon.svg";
import AddIcon from "../assets/Vector.svg";

interface props{
  title:string;
  setTitle: (title: string) => void;
  handleOnClick: () => void;
}

export default function TodoAddTaskFn({title, setTitle, handleOnClick}:props) {

  return (
    <>
      <div className={styles.TodoAddTaskBox}>
        <div className={styles.TodoAddTaskLeft}>
          <img
            className={styles.TodoAddTaskIcon}
            src={DoneTaskIcon}
            alt="taskIcon"
          />
          <input
            value={title}
            onChange={(event) => {
              setTitle(event.target.value);
            }}
            className={styles.TodoAddTaskInput}
            type="text"
            placeholder="Note"
          />
        </div>
        <button onClick={handleOnClick} className={styles.TodoAddTaskBtn}>
          <img src={AddIcon} alt="" />
        </button>
      </div>
    </>
  );
}
