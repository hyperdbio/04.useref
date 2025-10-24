import React, { useState } from 'react'

//사용자가 수정버튼을 클릭하면, 수정모드로 변경
const UpdateCompo = ({data}) => {

  const todos = data.todos;
  const setTodos = data.setTodos;
  const updateIdx = data.idx;

  //수정상태를 확인할 수 있는 state 생성(boolean)
  //현재 변경한 내용을 보관하는 state 생성
  const [isEditing, setEditing] = useState(false);
  const [currentTodo, setCurrentTodo] = useState("");

  //수정하기 기능구현
  const handleUpdate = () => {
    if(!isEditing){ //수정 모드 상태

      setTodos(
        todos.map((item, index) => {
          if(index === updateIdx) { // 사용자가 선택한 요소와 동일한지 판단}
            return (
              <input
               type="text"
               defaultValue={item}
               onChange={(event)=>setCurrentTodo(event.target.value)}
               />
            )
          }else{
            return item; // 수정할 내용이 아닌 데이터는 그대로 반환
          }
        })
      );

      setEditing(true);

    }else{ //수정 완료 상태

      setTodos(
        todos.map((item, index)=>{
          if(index === updateIdx){
            console.log(item.props.defaultValue);

          let newTodo =
            currentTodo === "" ? item.props.defaultValue : currentTodo;
          return newTodo;
          }else{
            return item;
          }
        })
      );
      setEditing(false);
    }
  }

  return (
    <div>
      <button onClick={handleUpdate}>{isEditing ? "수정완료":"수정하기"}</button>
    </div>
  )
}

export default UpdateCompo