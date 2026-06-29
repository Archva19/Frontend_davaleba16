import TodoAddTask from "./TodoAddTask";
import styles from "./TodoCard.module.css";
import TodoCardTop from "./TodoCardTop";

export default function TodoCard() {
  return (
    <>
      <div className={styles.todoCard}>
        <TodoCardTop />
        <TodoAddTask/>
      </div>
    </>
  );
}
