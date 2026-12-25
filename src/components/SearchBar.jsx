export default function SearchBar({ value, onChange }) {
  return (
    <label className="search-wrap">
      <span aria-hidden="true">⌕</span>
      <input value={value} onChange={e => onChange(e.target.value)} placeholder="Search your notes..." aria-label="Search notes" />
      {value && <button type="button" onClick={() => onChange('')} aria-label="Clear search">×</button>}
    </label>
  )
}