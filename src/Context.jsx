import {React,useState,useContext,createContext} from 'react'

export const Todocontext=createContext({
    todo:{}
})

export const Usercontext=Todocontext.Provider

export function Usecontext1(){
    return useContext(Todocontext)
}
