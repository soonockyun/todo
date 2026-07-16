import { useState, useRef, useCallback } from 'react'
import TodoContainer from './components/TodoContainer'
import TodoInput from './components/TodoInput'
import TodoList from './components/TodoList'

function App() {
  const [todos, setTodos] = useState([
    {
      id: 1, //key값으로 사용
      text: "리액트의 기초 알아보기", //텍스트
      checked : true, // 체크상태
      
    },
    {
      id: 2, //key값으로 사용
      text: "컴포넌트 스타일링해 보기", //텍스트
      checked : true, // 체크상태

    },
    {
      id: 3, //key값으로 사용
      text: "일정 관리 앱 만들어 보기", //텍스트
      checked : false, // 체크상태

    },
  ])

  //새로운 객체를 만들때 마다 id 값을 1씩 더해 주어야 하므로 useRef훅을 사용하여 관리, 다음에 추가할 객체의 id값은 4이므로 초기값을 4로 전달
  const nextId = useRef(4)

  //todos배열에 새객체를 추가하는 함수
  const onInput = useCallback(
    (text) => { //text는 TodoInput 컴포넌트에서 전달받은 매개변수(입력값)
      const todo = {
        id : nextId.current,
        text,
        checked: false,
      }
      //Array.concat() : 배열이나 값을 기존 배열의 뒤에 이어 붙여 새로운 배열을 반환하는 메서드(원본 배열 변경 X, 새로운 배열 생성)
      setTodos(todos.concat(todo))
      nextId.current += 1; //nextId를 1 증가
    },
    [todos] //배열이 변경될때마다 함수를 생성한다 이렇게 해야 변경된 배열이 적용된다
  )

  return (
    <>
      <TodoContainer>
        {/* onInput을 TodoList의 props로 전달 */}
        <TodoInput onInput={onInput} />
        <TodoList todos={todos}/>
      </TodoContainer>
    </>
  )
}

export default App
