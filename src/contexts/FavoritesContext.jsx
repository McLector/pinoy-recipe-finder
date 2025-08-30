// src/contexts/FavoritesContext.jsx
import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'

const FavoritesContext = createContext(null)

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState(() => {
    try {
      const raw = localStorage.getItem('favorites')
      return raw ? JSON.parse(raw) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites))
  }, [favorites])

  const add = (id) => setFavorites((prev) => (prev.includes(id) ? prev : [...prev, id]))
  const remove = (id) => setFavorites((prev) => prev.filter((x) => x !== id))
  const toggle = (id) => setFavorites((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
  const isFavorite = (id) => favorites.includes(id)

  const value = useMemo(() => ({ favorites, add, remove, toggle, isFavorite }), [favorites])

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>
}

export const useFavorites = () => {
  const ctx = useContext(FavoritesContext)
  if (!ctx) throw new Error('useFavorites must be used within FavoritesProvider')
  return ctx
}
