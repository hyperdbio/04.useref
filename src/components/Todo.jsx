import React from 'react'
import { useRef } from 'react';
import { useState } from 'react'
import DeleteCompo from './DeleteCompo'
import UpdateCompo from './UpdateCompo'
import CheckBoxCompo from './CheckBoxCompo'
import BottomMoveCompo from './BottomMoveCompo'
import TopMoveCompo from './TopMoveCompo'

const Todo = () => {
    //todo를 저장하는 배열 state 생성
    const [todos, setTodos] = useState([]);

    //사용자가 입력한 값을 참조하기 위한 Ref 생성
    const inputRef = useRef("");

    //입력한 값을 저장하는 함수 구현
    const addTodo = (event) => {
      event.preventDefault();

      const todo = inputRef.current.value.trim();
      if (!todo) return;
     

      //배열에 데이터를 추가할 때 concat() 활용
      //-> 기존 배열에 데이터를 병합하는 기능 | push() X
      setTodos([...todos, {text: todo, checked: false}]);

      inputRef.current.value = "";

      console.log(todos);

    }

  return (
    <div>
      <h1>Todo App 실습</h1>
      <hr></hr>

      {/* 할일 입력 */}
      <form onSubmit={addTodo}>
        <input type="text" ref={inputRef} />
        <input type="submit" value="등록" />
      </form>

      {/* 할일 목록 출력 */}
      <ul style={{ paddingLeft: "0" }}>
        {todos.map((item, index) => (
          <li key={index} style={{ display: "flex", gap: "5px", marginBottom: "5px" }}>
            <CheckBoxCompo data={{ todos, setTodos, idx: index }} />
            <DeleteCompo data={{ todos, setTodos, idx: index }} />
            <UpdateCompo data={{ todos, setTodos, idx: index }} />
            <TopMoveCompo data={{ todos, setTodos, idx: index }} />
            <BottomMoveCompo data={{ todos, setTodos, idx: index }} />

            {/* ✅ 실제 텍스트 출력 */}
            <span>{item.text}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Todo