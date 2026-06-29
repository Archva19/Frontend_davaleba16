import "./App.css";
import TodoCard from "./Components/TodoCard";
import TodoTitle from "./Components/TodoTitle";

export default function App() {
  return (
    <>
      <div className = "mainDiv">
        <TodoTitle />
        <TodoCard />
      </div>
    </>
  );
}
