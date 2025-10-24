import React from 'react';

const TopMoveCompo = ({ data }) => {
  
  const todos = data.todos;
  const setTodos = data.setTodos;
  const selectIdx = data.idx;

  const moveTop = () => {
    const result = todos
      .filter((item, index) => index === selectIdx)
      .concat(todos.filter((item, index) => index !== selectIdx));

    setTodos(result);
  };

  return (
    <div>
      <button onClick={moveTop}>맨위로 정렬</button>
    </div>
  );
};

export default TopMoveCompo;
