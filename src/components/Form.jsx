import { useState } from 'react'

export default function Form({ onAdd }) {
  const [title, setTitle] = useState('')
  const [desc, setDesc] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!title.trim()) return
    onAdd?.({ id: crypto.randomUUID(), title: title.trim(), desc: desc.trim() })
    setTitle('')
    setDesc('')
  }

  return (
    <form onSubmit={handleSubmit} className="card space-y-3">
      <div>
        <label className="block text-sm font-medium">Title</label>
        <input
          className="mt-1 w-full rounded-xl border px-3 py-2 outline-none focus:ring focus:ring-brand/30"
          placeholder="e.g., Buy milk"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>
      <div>
        <label className="block text-sm font-medium">Description</label>
        <textarea
          className="mt-1 w-full rounded-xl border px-3 py-2 outline-none focus:ring focus:ring-brand/30"
          placeholder="Optional description"
          rows={3}
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
        />
      </div>
      <button className="btn-primary" type="submit">Add</button>
    </form>
  )
}
