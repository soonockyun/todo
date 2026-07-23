import { memo } from "react";
import { List } from "react-window";
import TodoListItem from "./TodoListItem";
import "../styles/TodoList.scss";
//여러종류의 값을 전달해야 하는 경우에는 객체 통째로 전달하는 편이 나중에 성능 최적화때 편리하다

//index = 몇번째 Todo인지 알려줍니다.
//style = 현재 행이 화면의 어디에 위치할 지를 나타내는 스타일(작성하지 않을 경우 모든 항목이 같은 위치에 겹쳐짐)

function Row ({index, style, todos, onRemove, onToggle}) {
  const todo = todos[index];
  return (
    <div style={style}>
      {/*짝수 요소만 even클래스 추가 */}
      <TodoListItem 
        className={index % 2 === 0 ? "even" : ""}
        todo={todo}
        onRemove={onRemove}
        onToggle={onToggle}
      />
    </div>
  )
}
function TodoList({todos, onRemove, onToggle}) {
  //props로 받아온 todos배열과 onRemove함수와 onToggle함수를 map을 통해 TodoListItem으로 전달하여 렌더링합니다
  return (
    <List
      className="TodoList"
      rowComponent={Row} //각 행(Row)을 렌더링할 컴포넌트
      rowCount={todos.length}//전체 항목 개수
      rowHeight={57}//각행의 높이
      rowProps={{ //Row컴포넌트에 전달할 props
        todos,
        onRemove,
        onToggle
      }}
      overscanCount={5} //현재 화면 밖의 항목을 미리 렌더링할 개수(화면이 끊기지 않도록 도와줌)
      style={{//리스트의 전체 크기
        width:512,
        height:513
      }}
    />
  )
}

export default memo(TodoList);