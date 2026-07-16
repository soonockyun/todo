//checkBox아이콘을 불러와 사용합니다.
import {
  MdCheckBoxOutlineBlank,
  MdCheckBox,
  MdRemoveCircleOutline
} from "react-icons/md"
import "../styles/TodoListItem.scss";

//여러 css클래스를 쉽고 깔끔하게 조합해 주는 라이브러리
import cn from "classnames";

function TodoListItem ({ todo }) {
  //받아온 todo 객체를 구조 분해할당으로 각각 text변수와 checked변수에 나눠 할당
  const {text, checked} = todo;

  return (
    <div className="TodoListItem">
      {/* classnames로 checked가 true면 checked클래스를 추가 */}
      <div className={cn("checkbox", {checked})}>
        {/*checked가 ture면 mcCheckBox컴포넌트를 표시하고, false면 MdCheckBoxOutlineBlank컴포넌트를 표시 */}
        {checked ? <MdCheckBox /> : <MdCheckBoxOutlineBlank />}
        <div className="text">{text}</div>
      </div>
      <div className="remove">
        <MdRemoveCircleOutline />
      </div>
    </div>
  )
}

export default TodoListItem