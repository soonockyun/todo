import TodoListItem from "./TodoListItem";
import "../styles/TodoList.scss";
//여러종류의 값을 전달해야 하는 경우에는 객체 통째로 전달하는 편이 나중에 성능 최적화때 편리하다
function TodoList({todos}) {
  //props로 받아온 todos배열을 map을 통해 TodoListItem으로 전달하여 렌더링합니다
  return (
    <div className="TodoList">
      {todos.map(todo => (
        <TodoListItem todo={todo} key={todo.id}/>
      ))}
    </div>
  )
}

export default TodoList;