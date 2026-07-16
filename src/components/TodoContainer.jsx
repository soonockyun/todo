import "../styles/TodoContainer.scss";

//children은 부모 컴포넌트에서 전달받은 자식 객체
function TodoContainer ({children}) {
  return (
    <div className="TodoContainer">
      <div className="app-title">일정 관리</div>
      <div className="content">{ children }</div>
    </div>
  )
}

export default TodoContainer