import React, { useState } from "react";

function Todo() {

const [task,setTask]=useState("")
const [todos,setTodos]=useState([])
const [filter,setFilter]=useState("all")
const [editingId,setEditingId]=useState(null)
const [editText,setEditText]=useState("")
const [category,setCategory]=useState("Work")
const [darkMode,setDarkMode]=useState(false)
const [dragId,setDragId]=useState(null)

const addTodo=()=>{
if(task.trim()===""){
alert("Please enter a task!")
return
}

const newTodo={
id:Date.now(),
text:task,
completed:false,
category:category
}

setTodos([...todos,newTodo])
setTask("")
}

const deleteTodo=(id)=>{
setTodos(todos.filter(todo=>todo.id!==id))
}

const toggleComplete=(id)=>{
setTodos(
todos.map(todo=>
todo.id===id?{...todo,completed:!todo.completed}:todo
)
)
}

const clearCompleted=()=>{
setTodos(todos.filter(todo=>!todo.completed))
}

const startEdit=(todo)=>{
setEditingId(todo.id)
setEditText(todo.text)
}

const saveEdit=(id)=>{
if(editText.trim()==="") return

setTodos(
todos.map(todo=>
todo.id===id?{...todo,text:editText}:todo
)
)

setEditingId(null)
}

const handleDragStart=(id)=>{
setDragId(id)
}

const handleDrop=(id)=>{
const dragItem=todos.find(todo=>todo.id===dragId)
const dropItem=todos.find(todo=>todo.id===id)

const dragIndex=todos.indexOf(dragItem)
const dropIndex=todos.indexOf(dropItem)

const newTodos=[...todos]
newTodos.splice(dragIndex,1)
newTodos.splice(dropIndex,0,dragItem)

setTodos(newTodos)
}

const filteredTodos=todos.filter(todo=>{
if(filter==="active") return !todo.completed
if(filter==="completed") return todo.completed
return true
})

const totalCount=todos.length
const completedCount=todos.filter(todo=>todo.completed).length

return(
<>
<style>
{`

body{
margin:0;
font-family:'Poppins',sans-serif;
background:linear-gradient(135deg,#4facfe,#00f2fe);
}

.container{
width:460px;
margin:70px auto;
background:${darkMode?"#1f1f1f":"white"};
color:${darkMode?"#f5f5f5":"black"};
padding:30px;
border-radius:14px;
box-shadow:0 15px 40px rgba(0,0,0,0.25);
transition:0.3s;
}

.mode-toggle{
display:flex;
justify-content:flex-end;
margin-bottom:10px;
}

.switch{
position:relative;
display:inline-block;
width:42px;
height:22px;
}

.switch input{
opacity:0;
width:0;
height:0;
}

.slider{
position:absolute;
cursor:pointer;
top:0;
left:0;
right:0;
bottom:0;
background:#ccc;
border-radius:30px;
transition:.3s;
}

.slider:before{
position:absolute;
content:"";
height:16px;
width:16px;
left:3px;
bottom:3px;
background:white;
border-radius:50%;
transition:.3s;
}

input:checked + .slider{
background:#673ab7;
}

input:checked + .slider:before{
transform:translateX(20px);
}

h1{
text-align:center;
margin-bottom:20px;
}

.input-section{
display:flex;
gap:10px;
margin-bottom:15px;
}

select{
padding:10px;
border-radius:8px;
border:1px solid #ccc;
}

input{
flex:1;
padding:12px;
border-radius:8px;
border:1px solid #ccc;
}

button{
padding:10px 14px;
border:none;
border-radius:8px;
cursor:pointer;
transition:0.3s;
}

button:hover{
transform:scale(1.05);
}

.add-btn{
background:#4CAF50;
color:white;
}

.todo{
display:flex;
justify-content:space-between;
align-items:center;
padding:12px;
border-radius:8px;
margin-bottom:10px;
background:${darkMode?"#2a2a2a":"#f7f9fc"};
cursor:grab;
}

.todo span{
cursor:pointer;
}

.completed{
text-decoration:line-through;
opacity:0.6;
}

.category{
font-size:12px;
padding:4px 8px;
border-radius:6px;
background:#ddd;
margin-left:10px;
}

.actions button{
margin-left:6px;
}

.edit{
background:#ffc107;
}

.delete{
background:#ff4d4d;
color:white;
}

.save{
background:#2196F3;
color:white;
}

.stats{
display:flex;
justify-content:space-between;
margin-top:10px;
font-size:14px;
}

.filters{
display:flex;
justify-content:center;
gap:10px;
margin-top:15px;
}

.filter-btn{
background:#e4e7eb;
}

.clear{
margin-top:15px;
width:100%;
background:#673ab7;
color:white;
}

`}
</style>

<div className="container">

<div className="mode-toggle">
<label className="switch">
<input
type="checkbox"
checked={darkMode}
onChange={()=>setDarkMode(!darkMode)}
/>
<span className="slider"></span>
</label>
</div>

<h1>✨ Smart Todo List</h1>

<div className="input-section">

<input
type="text"
placeholder="Add a new task..."
value={task}
onChange={(e)=>setTask(e.target.value)}
/>

<select
value={category}
onChange={(e)=>setCategory(e.target.value)}
>
<option>Work</option>
<option>Study</option>
<option>Personal</option>
<option>Other</option>
</select>

<button className="add-btn" onClick={addTodo}>
Add
</button>

</div>

{filteredTodos.map(todo=>(

<div
key={todo.id}
className="todo"
draggable
onDragStart={()=>handleDragStart(todo.id)}
onDragOver={(e)=>e.preventDefault()}
onDrop={()=>handleDrop(todo.id)}
>

{editingId===todo.id?(
<>
<input
value={editText}
onChange={(e)=>setEditText(e.target.value)}
/>

<button
className="save"
onClick={()=>saveEdit(todo.id)}
>
Save
</button>
</>
):(
<>
<div>
<span
className={todo.completed?"completed":""}
onClick={()=>toggleComplete(todo.id)}
>
{todo.text}
</span>

<span className="category">
{todo.category}
</span>
</div>

<div className="actions">

<button
className="edit"
onClick={()=>startEdit(todo)}
>
Edit
</button>

<button
className="delete"
onClick={()=>deleteTodo(todo.id)}
>
Delete
</button>

</div>
</>
)}

</div>

))}

<div className="stats">
<span>Total: {totalCount}</span>
<span>Completed: {completedCount}</span>
</div>

<div className="filters">

<button
className="filter-btn"
onClick={()=>setFilter("all")}
>
All
</button>

<button
className="filter-btn"
onClick={()=>setFilter("active")}
>
Active
</button>

<button
className="filter-btn"
onClick={()=>setFilter("completed")}
>
Completed
</button>

</div>

<button
className="clear"
onClick={clearCompleted}
>
Clear Completed Tasks
</button>

</div>
</>
)
}

export default Todo