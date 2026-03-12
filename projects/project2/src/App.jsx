import { useState } from 'react'
function App() {
  const [todos, setTodos] = useState([])
  const [val, setVal] = useState("")
  const add = () => {
    if (val.trim()) setTodos([...todos, { id: Date.now(), text: val, done: false }])
    setVal("")
  }
  const del = (id) => setTodos(todos.filter(t => t.id !== id))
  const toggle = (id) => {
    let newList = [...todos]
    for (let t of newList) { if (t.id === id) t.done = !t.done }
    setTodos(newList)
  }
  return (
    <div className="p-4 flex flex-col items-center bg-gray-50 min-h-screen">
      <h2 className="text-xl font-bold mb-4">My Todo App</h2>
      <div className="flex gap-2 mb-4">
        <input className="border p-1 rounded" value={val} onChange={e => setVal(e.target.value)} />
        <button className="bg-blue-500 text-white px-3 py-1 rounded" onClick={add}>Add</button>
      </div>
      <div className="w-64">
        {todos.map(t => (
          <div key={t.id} className="flex justify-between bg-white p-2 mb-2 border rounded">
            <div className="flex gap-2">
              <input type="checkbox" checked={t.done} onChange={() => toggle(t.id)} />
              <span>{t.text}</span>
            </div>
            <button className="text-red-500 text-sm" onClick={() => del(t.id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  )
}
export default App

