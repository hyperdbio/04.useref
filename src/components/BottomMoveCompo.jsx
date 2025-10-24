import React from 'react'

const BottomMoveCompo = ({data}) => {

  const todos = data.todos;
  const setTodos = data.setTodos;
  const selectIdx = data.idx;

const moveBottom = () => {
    const result = todos
      .filter((item, index) => index === selectIdx)
      .concat(todos.filter((item, index) => index !== selectIdx));

    setTodos(result);
  };

  return (
    <div>
      <button onClick={moveBottom}>맨아래로정렬</button>
    </div>
  )
}

export default BottomMoveCompo