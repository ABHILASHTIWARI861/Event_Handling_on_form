import React,{useState}  from "react";


function App() {

const[touched,settouche]=useState(false);
const [text,set_text]= useState("Hello");
const[head,changes]=useState();

function update_text(event){
console.log(event.target.value);
var text_val=event.target.value;
changes(text_val);
}

function clicked(event){
  set_text(text + "  "+ head);
  event.preventDefault();
}


function touch(){
settouche(true);
}

function moved(){
settouche(false);
}

  return (
    <div className="container">
      <div className="box">
        <h1>{text}</h1>
        <form onSubmit={clicked}>
        <input onChange={update_text} placeholder="What's your name" /><br />
        <button  
         style={{backgroundColor:touched?"yellow":"red"}}
         onMouseEnter={touch}
         onMouseLeave={moved}
        >Submit</button>
        </form>
      </div>
    </div>
  );
}


export default App ;