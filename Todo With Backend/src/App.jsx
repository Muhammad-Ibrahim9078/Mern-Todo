import React, { useEffect, useState } from 'react'
import axios from 'axios';
function App() {

  let [input, setInput] = useState("");
  let [data, setData] = useState([]);

function handleSubmit() {
  let obj = input.trim();

  axios({
    method: 'post',
    url: 'http://localhost:4000/',
    data: {
      task: obj
    }
  }).then(() => {
    setInput("")
    dataFetch()
  })
}


function deleteBtn(id) {
  axios.delete(`http://localhost:4000/${id}`)
    .then(() => {
      dataFetch();
    })
}



function dataFetch(){

    fetch("http://localhost:4000/")
  .then(res => res.json())
  .then((res) => {
    console.log(res)
    setData(res)
  })
}



useEffect(()=>{
  dataFetch()
}, [])

  return (
    <>
      <div className='text-center'>
        <h1 className='text-6xl font-bold'>Todo List</h1>
        <br /><br />
        <input type="text"
          placeholder='Enter Task'
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

        <button
          onClick={handleSubmit}
          className="
    bg-blue-600  hover:bg-blue-700  text-white  font-semibold  px-6  py-2  rounded-lg  transition  duration-300"
        >
          Add
        </button>


{/*Todo Add Data Print */}
{data.map((item) => (
  <li key={item._id}>
    {item.task}

    <button
      onClick={() => deleteBtn(item._id)}
      className="bg-red-600 hover:bg-red-700 text-white font-semibold px-2 rounded-lg transition duration-300"
    >
      Delete
    </button>
  </li>
))}


      </div>
    </>
  )
}

export default App
