import { useState } from "react";
import { MdAdd } from "react-icons/md";
import "../styles/TodoInput.scss";

function TodoInput({onInput}) {
  //입력값을 관리할 수 있도록 useState를 사용하여 value상태를 정의
  const [value, setValue] = useState("");
  //인풋에 글자를 입력할 때 컴포넌트가 리렌더링될 때마다 함수를 새로 만들지 않고, 한번만 함수를 만들고 재사용할 수 있도록 useCallback훅을 사용합니다.
  // const onChange = useCallback((e) => {
  //   setValue(e.target.value)
  // }, []);

  // const onSubmit = useCallback(
  //   (e) => {
  //     e.preventDefault();

  //     //onInput함수에 현재 useState를 통해 관리하고 있는 value값을 파라미터로 넣어서 호출
  //     onInput(value);
  //     setValue(""); // value값 초기화
  //     //submit이벤트는 브라우저에서 새로고침을 발생시킵니다
  //     //이를 방지하기 위해 이함수를 호출
  //   },
  //   [value]
  // )

  const onChange = (e) => {
    setValue(e.target.value)
  }
  
  const onSubmit = (e) => {
    onInput(value);
    setValue("");
    e.preventDefault(); //새로고침을 막아줌
  }

  return (
    <form className="TodoInput" onSubmit={onSubmit}>
      <input 
        placeholder="할 일을 입력하세요" 
        value={value}
        onChange={onChange}
      />
      <button type="submit">
        <MdAdd />
      </button>
    </form>
  )
}

export default TodoInput;