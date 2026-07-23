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
  
  //최초 한번 조회
  useEffect(() => {
    reloadTodos();
  },[reloadTodos])

//추가
const onInput = useCallback(
  async (text) => {
    //string문자열.trim() = 문자열의 빈 여백을 제거하는 메서드
    //빈문자나 false로 판단되는 값을 전달받으면 함수를 종료해라
    if(!text.trim()) return;
    //post로 db에 새로운 객체를 text값을 적용하여 추가
    await axios.post("/todos", {
      text,
      checked: false,
    })

    await reloadTodos();
  },
  []
)
//삭제
  const onRemove = useCallback(
    async (id) => {
      //전달받은 해당 id값과 일치 하는 데이터를 삭제
      await axios.delete("/todos/" + id);
      await reloadTodos();
    },[]
  );

//완료 체크
const onToggle = useCallback(
  async (id) => {
    //데이터배열을 순회하면서 해당데이터의 id값과 인자로 전달받은 id값이 같으면 반환
    const todo = todos.find((todo) => todo.id === id) //반환
    if(!todo) return; //todo값이 없으면 함수를 종료

    //checked값만 반전시킴(true <-> false)
    await axios.put("/todos/" + id, {
      ...todo,
      checked: !todo.checked
    })

    await reloadTodos();
  },[todos]
)

  return (
    <>
      <TodoContainer>
        {/* onInput을 TodoList의 props로 전달 */}
        <TodoInput onInput={onInput} />
        {/*onRemove함수를 호출 */}
        <TodoList 
          todos={todos}  
          onRemove={onRemove}
          onToggle={onToggle}
        />
      </TodoContainer>
    </>
  )
}

export default App
