import {React,useState} from 'react'

import { Usercontext } from './Context.jsx'
import { Usecontext1 } from './Context'


function Addtodo({id,input,Num,finished}) {
    const {setInputValue,setRowNumber,rowNumber,inputValue,del,array,setarray,toggle,done,setdone,green}=Usecontext1()
//     if(!done){

//     }else{

//     }
   return (

     
     <div className={  `flex items-center mx-auto max-w-3xl p-3  border-2 border-black rounded-2xl shadow-sm gap-4 my-4 ${finished? "bg-green-400":"bg-amber-50"}`}  >
      {/* Left side: Variable Number and Input Field */}
      <div className="flex items-center flex-1 gap-3">
        <span className="text-xl font-bold text-gray-800 min-w-6">
          {Num}
        </span>
        <input
          type="text"
          readOnly
          value={input}
        //   onChange={(e) => setInputValue(e.target.value)}
          placeholder="Input Field"
          className={`w-full px-3 py-1.5 text-lg border-b-2 border-black focus:outline-none focus:border-blue-500 placeholder-gray-400 ${finished? "line-through decoration-3":"text-black"}`}
          />
      </div>

      {/* Right side: Action Buttons */}
      <div className="flex items-center gap-4 shrink-0">
        {/* Done Button */}
        <button 
          onClick={() => {
            console.log('Done clicked');
            green(id)

           
                 
            
        }}
          className={`flex items-center gap-1.5 px-3 py-1.5 border border-gray-400 rounded  transition-colors ${finished?"hover:bg-emerald-500":"hover:bg-gray-50"}`}
          >
          <span className="inline-block w-4 h-4 border border-gray-600 rounded-sm"></span>
          <span className="font-medium text-gray-700">Done</span>
        </button>

        {/* Delete Button */}
        <div>
        <button 
          onClick={()=>{
            //console.log(event.currentTarget.parentElement.id);
            del(id)

          }}
          className={`flex items-center gap-1.5 px-3 py-1.5 border border-gray-400 rounded  transition-colors ${finished?"hover:bg-emerald-500":"hover:bg-gray-50"}`}
          >
          <div className="flex items-center justify-center w-5 h-5 border border-black rounded-sm bg-gray-100">
            <span className="font-bold text-red-600 text-sm leading-none">X</span>
          </div>
          <span className="font-medium text-gray-700">Delete</span>
        </button>
      </div>
     </div>
    </div>
  );
}

export default Addtodo
