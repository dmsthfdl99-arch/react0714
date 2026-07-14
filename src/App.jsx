import Child from "./Child";
import Member from "./Member.jsx";
import "./style.css";

function App() {
  // 컴포넌트의 조건: 함수명이 대문자로 시작, return이 있어야되고 태그를 꼭 넣어야함
  
  return (
    <div className="card">
      <h1>안녕하세요</h1>
      <Child></Child> 
      <Child />      
      <Member />
    </div>
  );
}

export default App;