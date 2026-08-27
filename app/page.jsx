"use client"

import { useState, useEffect } from "react"
import AddTodo from "./components/AddTodo"
import TodoList from "./components/TodoLists"

export default function Home() {

  const [todos, setTodos] = useState([])

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("todos")) || [];
    if (stored) setTodos(stored)
  }, [])

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos))
  }, [todos])

  const addTodo = (text) => {
    const newTodo = {
      id: Date.now(),
      text,
      completed: false
    }

    setTodos([...todos, newTodo])
  }

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center">

      <div className="bg-white shadow-xl rounded-xl p-8 w-100">

        <h1 className="text-2xl font-bold mb-6 text-center">
          Todo App
        </h1>

        <AddTodo addTodo={addTodo} />

        <TodoList
          todos={todos}
          deleteTodo={deleteTodo}
        />

      </div>

    </main>
  )
}