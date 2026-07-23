import { useState, useEffect, useCallback } from 'react'
import axios from "axios";
import TodoContainer from './components/TodoContainer'
import TodoInput from './components/TodoInput'
import TodoList from './components/TodoList'

//베이스 서버 설정
axios.defaults.baseURL = "http://localhost:3003";

function App() {
  const [todos, setTodos] = useState([])
  const reloadTodos = useCallback (async() => {
    const res = await axios.get("/todos");
    setTodos(res.data)
  },[])
  
  useEffect(() => {
    reloadTodos();
  },[reloadTodos])

  return (
    <>
      <TodoContainer>
        {/* onInput을 TodoList의 props로 전달 */}
        <TodoInput />
        {/*onRemove함수를 호출 */}
        <TodoList todos={todos}  />
      </TodoContainer>
    </>
  )
}

export default App
