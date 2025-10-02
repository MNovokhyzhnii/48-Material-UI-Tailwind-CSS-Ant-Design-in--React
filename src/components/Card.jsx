export default function Card({ item, onRemove }) {
  return (
    <div className="card flex items-start justify-between">
      <div>
        <h3 className="text-lg font-semibold">{item.title}</h3>
        {item.desc && <p className="mt-1 text-slate-600">{item.desc}</p>}
      </div>
      <button
        className="btn"
        onClick={() => onRemove?.(item.id)}
        aria-label={`Remove ${item.title}`}
        title="Remove"
      >
        ✕
      </button>
    </div>
  )
}
