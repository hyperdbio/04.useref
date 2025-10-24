import React from 'react'
import { useRef } from 'react'

//Ref(reference)란?
// - DOM요소에 접근하여 컴포넌트 내 데이터를 저장할 때 사용
// - ref -> 리렌더링 발생X
// - state에 의해서 리렌더링이 발생하더라도 ref값은 유지
// - 렌더링을 발생시키지 않고 컴포넌트 내부에 데이터를 유지할 때 사용
//    + DOM 요소에 값을 접근할 때
const UseRefExam = () => {

    const idRef = useRef("");
    const pwRef = useRef("");

    const handleSubmit = (event) => {
        event.preventDefault();
        console.log("로그인 시도...");
        console.log(idRef.current.value);
        console.log(pwRef.current.value);

        if(!idRef.current.value || pwRef.current.value) {
            alert("값을 반드시 채워주세요!")
            return;
        }
        if(pwRef.current.value.length < 6) {
            alert("6자리 이상 입력해주세요!");
            return;
        }

    }

  return (
    <div>
        <h1>로그인 폼</h1>
        <form>
            <input type="text" ref={idRef}/><br/>
            <input type="password" ref={pwRef}/><br/>
            <input type="submit" value="로그인" onClick={handleSubmit}/>
        </form>
    </div>
  )
}

export default UseRefExam