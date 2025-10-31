import React, { useEffect, useState } from 'react'

function App() {

const[todos,setTodos]=useState([])

const getData =() =>{
fetch("")
.then((rawData)=>rawData.json())
.then((response)=>setTodos(response.todos))
.catch((error)=>console.log(error)
)

useEffect(()=>{

getData();

},[])



}

  return (
    <div>

    <table border={1}>
     <thead>
     <tr>
     <th>Id</th>
     <th>Todo</th>
     <th>Completed</th>
     <th>User Id</th>

     </tr>
     </thead>
     <tbody>




     </tbody>
   {
     todos.map((rec)=> (
    <tr>
    <td>rec.id</td>
    <td>rec.todo</td>
    <td>rec.completed?"yes":"no</td>
    <td>rec.User id</td>

    </tr>

     ))



   }


    </table>


      
    </div>
  )
}

export default App
