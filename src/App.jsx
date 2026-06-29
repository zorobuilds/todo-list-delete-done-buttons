import { useState } from 'react'
import Todo from './Todo.jsx'
import { Usercontext } from './Context.jsx'
import Addtodo from './Addtodo.jsx';

function App() {
  const [rowNumber, setRowNumber] = useState(1);
  const [inputValue, setInputValue] = useState('');
  const [showAddTodo, setShowAddTodo] = useState(false);
  const [array,setarray]=useState([]);
  const [done, setdone] = useState(false);
  

  
  function add(){
    setarray([...array,{
    id: Date.now(),
    input:inputValue,
    Num:rowNumber,
    finished:done
  }]);
    console.log(array)
}
  
  function del(id){
    
    const updatedkeys=array.filter((e)=>e.id!==id)
    setarray(updatedkeys)
  }
  const h=document.querySelector("html").classList;
  function toggle(){
    h.remove("light","dark")
    h.add("dark")
    
  }
  function green(id){
    const zoro= array.map((gn)=>{
      if (gn.id===id){

        return { ...gn, finished:!gn.finished }
      
    }else{
      return gn
    }
    
    

  })
  setarray(zoro)
  }
  
  

  return (
    
    <Usercontext value={{setInputValue,setRowNumber,rowNumber,setShowAddTodo,inputValue,add,setarray,del,array,toggle,done,setdone,green}}>
  
    <Todo></Todo>
    {array.map((id)=>(<Addtodo id={id.id} key={id.id} input={id.input} Num={id.Num} finished={id.finished} ></Addtodo>))}
    
   
    </Usercontext>
  )
}
export default App
