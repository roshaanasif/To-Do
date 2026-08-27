"use client"

import { useState } from "react"

export default function AddTodo({ addTodo }) {

  const [text, setText] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!text.trim()) return

    addTodo(text)
    setText("")
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-4">

      <input
        type="text"
        placeholder="Enter a task..."
        className="border rounded-lg px-3 py-2 w-full"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button
        className="bg-blue-500 text-white px-4 rounded-lg hover:bg-blue-600"
      >
        Add
      </button>

    </form>
  )
}