import { memo } from "react";
//checkBox아이콘을 불러와 사용합니다.
import {
  MdCheckBoxOutlineBlank,
  MdCheckBox,
  MdRemoveCircleOutline
} from "react-icons/md"
import "../styles/TodoListItem.scss";

//여러 css클래스를 쉽고 깔끔하게 조합해 주는 라이브러리
import cn from "classnames";
//onRemove함수를 부모 컴포넌트로부터 전달 받음
function TodoListItem ({ todo, onRemove, onToggle, className }) {
  //받아온 todo 객체를 구조 분해할당으로 각각 text변수와 checked변수에 나눠 할당
  const {id, text, checked} = todo;

  return (
    <div className={cn("TodoListItem", className)}>
      {/* classnames로 checked가 true면 checked클래스를 추가 */}
      <div 
        className={cn("checkbox", {checked})} 
        onClick={() => onToggle(id)}
      >
        {/*checked가 ture면 mcCheckBox컴포넌트를 표시하고, false면 MdCheckBoxOutlineBlank컴포넌트를 표시 */}
        {checked ? <MdCheckBox /> : <MdCheckBoxOutlineBlank />}
        <div className="text">{text}</div>
      </div>
      {/*삭제버튼을 누르면 TodoListItem에서 onRemove함수에 현재 자신이 가진 id를 넣어서 삭제 함수를 호출 */}
      <div className="remove" onClick={() => onRemove(id)}>
        <MdRemoveCircleOutline />
      </div>
    </div>
  )
}
//todo, onRemove, onToggle이 바뀌지 않으면 리렌더링 하지 않습니다
export default memo(TodoListItem)