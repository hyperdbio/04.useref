import React from 'react'

const CheckBoxCompo = ({ data }) => {
  const todos = data.todos;
  const setTodos = data.setTodos;
  const checkIdx = data.idx;

  const handleCheck = (event) => {
    const isChecked = event.target.checked;

    setTodos(
      todos.map((item, index) => {
        if (index === checkIdx) {
          return { text: item.text, checked: isChecked };
        }
        return item;
      })
    );
  };

  return (
    <div>
      <input type="checkbox" onChange={handleCheck} />
      {/* 렌더링 시 체크 여부에 따라 가운데줄 */}
      {todos[checkIdx]?.checked ? <del>{todos[checkIdx].text}</del> : todos[checkIdx].text}
    </div>
  );
};

export default CheckBoxCompo;
