import React from 'react'
import { useEffect, useState } from 'react'
import axios from 'axios'
import toast from "react-hot-toast";

const App = () => {

  const [todos, setTodos] = useState([]);
  const [todosCount, setTodosCount] = useState('');
  const [todosCompleted, setTodosCompleted] = useState('');
  const [todosIncompleted, setTodosIncompleted] = useState('');
  const [titleInput, setTitleInput] = useState('');

  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState(null);

  //fetch todos once component loads
    useEffect(() => {
      getTodos();
    }, [])

  //function to fetch the todos from backend
    const getTodos = async () => {
      try {
        //getting the response, we dont need to write json as axios automatically gives json
        const response = await axios.get("http://localhost:8000/api/todos/getall");

        // console.log(response); //checking for objects there

        //saving the db array into frontend array
        setTodos(response.data.data);

        //todosCount
        setTodosCount(response.data.count);
        setTodosCompleted(response.data.completed);
        setTodosIncompleted(response.data.inCompleted);

      } catch (error) {
        console.log(error);
      } 
    }

  //function to add todo
    const addTodo = async () => {

      try {
        //call the api
        const response = await axios.post("http://localhost:8000/api/todos/create",
          { title: titleInput }
        );

        //show toast
        if (response.data.success) {
          toast.success(response.data.message)
        }

        //clear the input field
        setTitleInput("");

        //fetch arrays and refresh website
        getTodos();

      } catch (error) {
        console.log("Full error:", error);
        console.log("Error response:", error.response);

        if (error.response) {
          toast.error(error.response.data.message);
        } else {
          toast.error("Something went wrong");
        }
      }
    }

  //function to delete todo
    const deleteTodo = async (id) => {
      try {
        //call the api
        const response = await axios.delete(`http://localhost:8000/api/todos/delete/${id}`);

        //refresh and fetch todo
        await getTodos();

        //show toast
        toast.success(response.data.message);

      } catch (error) {
        console.log(error)
        console.log(error.response);
        if (error.response) {
          toast.error(error.response.data.message);
        } else {
          toast.error("Something went wrong");
        }
      }
    }

  //function to mark todos
    const toggleCompleted = async (id) => {

      try {
        //call the api
        const response = await axios.put(`http://localhost:8000/api/todos/toggle/${id}`)

        //refresh and fetch todo
        await getTodos();

        //show toast
        toast.success(response.data.message);

      } catch (error) {
        console.log(error)
        console.log(error.response);
        if (error.response) {
          toast.error(error.response.data.message);
        } else {
          toast.error("Something went wrong");
        }
      }
    }

    //function to update todo
    const updateTodo = async (id) => {

      try {
        //call the api
        const response = await axios.put(`http://localhost:8000/api/todos/update/${id}`, {
          title: editTitle
        });

        //refresh and fetch todo
        await getTodos();

        // get out of editing
        setEditingId(null);

        //show toast
        toast.success(response.data.message);

      } catch (error) {
        console.log(error)
        console.log(error.response);
        if (error.response) {
          toast.error(error.response.data.message);
        } else {
          toast.error("Something went wrong");
        }
      }
      
    }
  


  return (
    <div className="min-h-screen bg-linear-to-br from-indigo-100 via-white to-purple-100 flex items-center justify-center p-6">
      
      {/* Main Card */}
      <div className="w-full max-w-2xl bg-white shadow-2xl rounded-3xl p-8 space-y-8">

        {/* Header */}
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-800">My Todo List</h1>
          <p className="text-gray-500 mt-2">Stay organized. Stay productive.</p>
        </div>

        {/* Input Section */}
        <div className="flex gap-4">
          <input
            type="text" value={titleInput} onChange={(e) => setTitleInput(e.target.value)} onKeyDown={(e) => { if(e.key === "Enter") { addTodo() } } }
            placeholder="Add a new task..."
            className="flex-1 px-5 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition duration-200"
          />
          <button onClick={addTodo} className="px-6 py-3 bg-indigo-500 text-white rounded-xl hover:bg-indigo-600 transition duration-200 shadow-md cursor-pointer">
            Add
          </button>
        </div>

        {/* Todo List */}
          <div className="space-y-4">
            {todos.map((todo) => (

              editingId === todo._id ? (
                // ✅ Editing Mode
                <div
                  key={todo._id}
                  className="flex items-center justify-between bg-indigo-50 p-4 rounded-xl shadow-md border border-indigo-200"
                >
                  <input
                    type="text"
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)} onKeyDown={(e) => { if(e.key === "Enter"){ updateTodo(todo._id) }}}
                    className="flex-1 px-3 py-2 rounded-lg border border-indigo-300 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                  />

                  <div className="flex gap-3 ml-4">
                    <button
                      onClick={() => updateTodo(todo._id)}
                      className="px-3 py-1 text-sm bg-green-500 text-white rounded-lg hover:bg-green-600 transition cursor-pointer"
                    >
                      ✓
                    </button>

                    <button
                      onClick={() => setEditingId(null)}
                      className="px-3 py-1 text-sm bg-red-500 text-white rounded-lg hover:bg-red-600 transition cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                </div>

              ) : (

                // ✅ Normal Mode
                <div
                  key={todo._id}
                  className={`flex items-center justify-between p-4 rounded-xl shadow-sm transition duration-200 ${
                    todo.completed
                      ? "bg-green-50"
                      : "bg-gray-50 hover:shadow-md"
                  }`}
                >
                  <span
                    onClick={() => toggleCompleted(todo._id)}
                    className={`cursor-pointer ${
                      todo.completed
                        ? "text-gray-500 line-through"
                        : "text-gray-700"
                    }`}
                  >
                    {todo.title}
                  </span>

                  <div className="flex gap-3">
                    <button
                      onClick={() => {
                        setEditingId(todo._id);
                        setEditTitle(todo.title);
                      }}
                      className="px-3 py-1 text-sm bg-yellow-400 text-white rounded-lg hover:bg-yellow-500 transition cursor-pointer"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => deleteTodo(todo._id)}
                      className="px-3 py-1 text-sm bg-red-500 text-white rounded-lg hover:bg-red-600 transition cursor-pointer"
                    >
                      Delete
                    </button>
                  </div>
                </div>

              )
            ))}
          </div>


          

        {/* Footer */}
        <div className="border-t pt-4 text-center text-gray-500">
          <div className='flex justify-center gap-5'>
            <p>Total Tasks: <span className="font-semibold text-gray-700">{todosCount}</span></p>  
            <p>Completed: <span className="font-semibold text-gray-700">{todosCompleted}</span></p> 
            <p>Incomplete: <span className="font-semibold text-gray-700">{todosIncompleted}</span></p>
            
          </div>   
        </div>
      </div>
    </div>
  )
}

export default App