export default function Header({ title = 'My React App' }) {
  return (
    <header className="sticky top-0 z-10 border-b bg-white/60 backdrop-blur">
      <div className="mx-auto max-w-5xl px-4 py-4">
        <h1 className="text-2xl font-bold">{title}</h1>
      </div>
    </header>
  )
}
