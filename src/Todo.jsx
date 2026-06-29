import React from 'react'
import { Todocontext } from './Context'
import { Usecontext1 } from './Context'





function Todo() {
  
  const {setInputValue,setRowNumber,rowNumber,setShowAddTodo,add,array,setarray}=Usecontext1()
  
  
    return(
    <div className="flex items-center max-w-md mx-auto whitespace-nowrap ">
  <input 
     
  
    type="text" 
    placeholder="Enter your text..." 
    className='w-full px-4 py-2 text-gray-700 bg-purple-300 border border-gray-300 rounded-l-lg focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 transition duration-200 '
    onChange={(e) => setInputValue(e.target.value)}
  />
  <button 
    type="button" 
    className="px-5  py-2 font-medium text-white bg-blue-500 border border-blue-500 rounded-r-lg hover:bg-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-200 transition duration-200"
    onClick={()=>{setRowNumber(rowNumber+1);add();}}
    
  >
    Done
  </button>
</div>
  )
}

export default Todo
 