

export default function TodoList({ todos, deleteTodo }) {

  if (todos.length === 0) {
    return <p className="text-center text-gray-400">No tasks yet</p>
  }

  return (
    <div className="space-y-3">

      {todos.map(todo => (
      
         <div className="flex justify-between items-center border p-3 rounded-lg">

      <span>
        {todo.text}
      </span>

      <button
        onClick={() => deleteTodo(todo.id)}
        className="text-red-500 hover:text-red-700"
      >
        Delete
      </button>

    </div>
      ))}

    </div>
  )
}