import { useState } from 'react'
import Header from './components/Header.jsx'
import Form from './components/Form.jsx'
import Card from './components/Card.jsx'

export default function App() {
  const [items, setItems] = useState([])

  const handleAdd = (item) => setItems((prev) => [item, ...prev])
  const handleRemove = (id) => setItems((prev) => prev.filter((i) => i.id !== id))

  return (
    <div className="min-h-screen bg-slate-50">
      <Header title="React + Tailwind Demo" />
      <main className="mx-auto max-w-5xl space-y-6 px-4 py-8">
        <Form onAdd={handleAdd} />
        <section className="grid gap-4 md:grid-cols-2">
          {items.length === 0 && (
            <p className="text-slate-600">No items yet. Add your first one!</p>
          )}
          {items.map((item) => (
            <Card key={item.id} item={item} onRemove={handleRemove} />
          ))}
        </section>
      </main>
    </div>
  )
}
