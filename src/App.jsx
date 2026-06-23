import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { v4 as uuidv4 } from 'uuid';


function App() {
  const [todo, setTodo] = useState('')
  const [todos, setTodos] = useState([])
  const [showFinished, setShowFinished] = useState(true)


  const handleEdit = (e, id) => {
    let t = todos.filter(i => i.id === id);
    setTodo(t[0].todo)

    let index = todos.findIndex(item => {
      return item.id === id;
    })

    let newTodos = todos.filter(item => {
      return item.id !== id
    });
    setTodos(newTodos)
    saveToLS();
  }


  useEffect(() => {
    let todoString = localStorage.getItem('todos');
    if (todoString) {
      let todos = JSON.parse(localStorage.getItem('todos'));
      setTodos(todos)
    }

  }, [])

  const toggleFinished = (e) => {
    setShowFinished(!showFinished)
  }


  const saveToLS = (params) => {
    localStorage.setItem('todos', JSON.stringify(todos))
  }


  const handleAdd = () => {
    setTodos([...todos, { id: uuidv4(), todo, isCompleted: false }])
    setTodo('')
    saveToLS()
  }

  const handleDelete = (e, id) => {
    console.log(`The id is ${id}`);
    let index = todos.findIndex(item => {
      return item.id === id;
      saveToLS();
    })
    console.log(index);
    let newTodos = todos.filter(item => {
      return item.id !== id
    });
    setTodos(newTodos)
    saveToLS();
  }

  const handleChange = (e) => {
    setTodo(e.target.value)
  }

  const handleCheckbox = (e) => {
    let id = e.target.name;
    console.log(`The id is ${id}`);
    let index = todos.findIndex(item => {
      return item.id === id
    })
    let newTodos = [...todos];
    newTodos[index].isCompleted = !newTodos[index].isCompleted;
    setTodos(newTodos)
    saveToLS();
  }


  return (
    <>
      < Navbar />
      <div className="mx-3 md:container md:mx-auto my-5 rounded-xl p-5 bg-violet-100 min-h-[80vh] md:w-1/2">
        <h2 className='  font-bold text-center text-xl'>ITask - Manage Your Todos At One Place</h2>
        <div className="addTodo   my-5 flex flex-col gap-4">
          <h2 className=' text-lg font-bold'>Add a new todo</h2>
          <input onChange={handleChange} value={todo} type="text" className="bg-white  w-full rounded-full px-5 py-1" />
          <button onClick={handleAdd} disabled={todo.length <= 3} className="bg-violet-800 hover:bg-violet-950 disabled:bg-violet-700  p-2 py-1 text-sm font-bold text-white  rounded-md ">Save</button>
        </div>
        <input onChange={toggleFinished} type="checkbox" checked={showFinished} /> Show Finished



        <h1 className='text-lg font-bold my-5'>Your Todos</h1>
        {todos.length === 0 && <div className='m-5 font-bold'>No Todos to Display</div>}
        <div className="todos">
          {todos.map(item => {

            return (showFinished || item.isCompleted) && <div key={item.id} className="todo flex  py-3  justify-between">
              <input name={item.id} onChange={handleCheckbox} type="checkbox" value={item.isCompleted} id="" />
              <div className={item.isCompleted ? "line-through" : ""}>{item.todo}</div>
              <div className=" flex gap-2 items-center "></div>
              <div className="button">
                <button onClick={(e) => { handleEdit(e, item.id) }} className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-md mx-2"><FaEdit /> </button>
                <button onClick={(e) => { handleDelete(e, item.id) }} className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-md mx-2"><MdDelete /></button>
              </div>
            </div>
          })}
        </div>
      </div>

    </>
  )
}

export default App
