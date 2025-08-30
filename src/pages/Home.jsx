// src/pages/Home.jsx
import { useEffect, useMemo, useState } from 'react'
import RecipeCard from '../components/RecipeCard.jsx'

export default function Home() {
  const [recipes, setRecipes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [search, setSearch] = useState('')

  useEffect(() => {
    let cancelled = false
    async function load() {
      try {
        setLoading(true)
        const res = await fetch('/data/recipes.json')
        if (!res.ok) throw new Error('Failed to load recipes.json')
        const data = await res.json()
        if (!cancelled) setRecipes(data)
      } catch (err) {
        if (!cancelled) setError(err.message)
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    load()
    return () => { cancelled = true }
  }, [])

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase()
    if (!term) return recipes
    return recipes.filter(r => r.name.toLowerCase().includes(term))
  }, [recipes, search])

  if (loading) return <p className="status">Loading recipes…</p>
  if (error) return <p className="status error">Error: {error}</p>

  return (
    <section className="home">
      <div className="searchbar">
        <input
          type="text"
          placeholder="Search recipes by name…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {filtered.length === 0 ? (
        <p className="status">No recipes match “{search}”.</p>
      ) : (
        <div className="grid">
          {filtered.map((r) => <RecipeCard key={r.id} recipe={r} />)}
        </div>
      )}
    </section>
  )
}
