import { useState,useEffect } from 'react'
import Todo from './Todo.jsx'
import { Usercontext } from './Context.jsx'
import Addtodo from './Addtodo.jsx';

function App() {
  const [rowNumber, setRowNumber] = useState(1);
  const [inputValue, setInputValue] = useState('');
  const [showAddTodo, setShowAddTodo] = useState(false);
  const [array,setarray]=useState([]);
  const [done, setdone] = useState(false);
  const [loaded, setLoaded] = useState(false);
  

  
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

  
  useEffect(function(){
    
    const arr=localStorage.getItem("obito");
    console.log('prev data ==',arr)
    const arr1=JSON.parse(arr);
    console.log('prev data in array ==',arr1)
    if (arr1.length>0){
      console.log('if statmenet ran ,,,')

      const zoro=arr1[arr1.length - 1].Num;
      console.log(zoro)
      setRowNumber(zoro+1);
      setarray(arr1)
      setLoaded(true)
    }else{
      console.log('else has ran,,,,')
      setarray([])
      setRowNumber(1)
      setLoaded(true)
  }
    
  },[])
  
  useEffect(function(){
    if(loaded){
      let str=JSON.stringify(array)
    console.log('data saved ==',array)
    console.log("String data saved==", JSON.stringify(array));
    localStorage.setItem("obito",str)
     
    }
  },[array])

  

  

  return (
    
    <Usercontext value={{setInputValue,setRowNumber,rowNumber,setShowAddTodo,inputValue,add,setarray,del,array,toggle,done,setdone,green}}>
  
    <Todo></Todo>
    {array.map((id)=>(<Addtodo id={id.id} key={id.id} input={id.input} Num={id.Num} finished={id.finished} ></Addtodo>))}
    
   
    </Usercontext>
  )
}
export default App
