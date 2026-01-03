import { useState } from "react";
import { Card } from "./Components/ui/card";
import{Input}from "./Components/ui/input";
import {Textarea}from "./Components/ui/textarea";
import{Button}from "./Components/ui/button";
export default function App(){
  const[form,setForm]=useState({name:"",email:"",feedback:""})
  const[submitted,setSubmitted]=useState(null)
  const handleSubmit=()=>{
    setSubmitted(form)
    setForm({name:"",email:"",feedback:""})
  }
  const images=[
    "https://via.placeholder.com/300x200?text=image+1",
    "https://via.placeholder.com/300x200?text=image+2",
    "https://via.placeholder.com/300x200?text=image+3",
  ]
  const[index,setIndex]=useState(0)

  const[todo,setTodo]=useState("")
  const[todos,setTodos]=useState([])
    const addTodo=()=>{
      if(!todo)return
      setTodos([...todos,{text:todo,done:false}])
      setTodo("")
    }
    const toggleTodo=(i)=>{
      const updated=[...todos]
      updated[i].done=!updated[i].done
      setTodos(updated)
    }
    return(
      <div className="p-6 space y-8 max-w-3xl mx-auto">
       <Card>
        <h2 className="text-xl font-bold mb-3">Feedback form</h2>
        <input placeholder="Name"
        value={form.name}
        onChange={(e)=>setForm({...form, name:e.target.value})}/>
        <input className="mt-2"
        placeholder="Email"
        value={form.email}
        onChange={(e)=>setForm({...form,email:e.target.value})}/>
        <input className="mt-2"
        placeholder="Feedback"
        value={form.feedback}
        onChange={(e)=>setForm({...form,feedback:e.target.value})}/>
        <Button className="mt-3"onClick={handleSubmit}>
          Submit
        </Button>
        {submitted &&(
          <div className="mt-4">
            <p><b>Name:</b>{submitted.name}</p>
             <p><b>Email:</b>{submitted.email}</p>
              <p><b>Feedback:</b>{submitted.feedback}</p>
          </div>
        )}
       </Card>
       <Card>
        <h2 className="text-xl font-bold mb-3">Image Slideshow</h2>
        <img src={images[index]}className="mb-3 rounded"/>
        <div className="flex-gap-2">
          <Button onClick={()=>setIndex((index+images.length-1)%images.length)}>
            Previous
          </Button>
          <Button onClick={()=>setIndex((index+1)%images.length)}>
            Next
          </Button>
        </div>
       </Card>
       <Card>
        <h2 className="text-xl font-bold mb-3">To-Do List</h2>
        <div className="flex-gap-2">
          <input placeholder="Add todo"
          value={todo}
          onChange={(e)=>setTodo(e.target.value)}/>
          <Button onClick={addTodo}>Add</Button>
        </div>
        <ul className="mt-3 space-y-2">
          {todos.map((t,i)=>(
            <li key={i}className="flex items-center gap-2">
              <input type="checkbox"
              checked={t.done}
              onChange={()=>toggleTodo(i)}/>
              <span className={t.done?"line-through":""}>
                {t.text}
              </span>
            </li>
          ))}
        </ul>
       </Card>
      </div>
    )
  
}