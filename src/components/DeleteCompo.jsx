import React from 'react'

const DeleteCompo = ({data}) => {
    console.log(data);

    const deleteTodo = () => {
        //사용자가 선택한 할일 데이터를 삭제( index 활용 )
        let result = data.todos.filter((item,index)=> index != data.idx );

        //선택할 할일 데이터의 index와 동일하지 않는 값들을 초기화
        // ex) 1번 위치 데이터 선택 -> [0,2,3] 에 대한 데이터만 필터링
        data.setTodos(result);
    }

  return (
    <div>
        <button onClick={deleteTodo}>삭제</button>
    </div>
  )
}

export default DeleteCompo