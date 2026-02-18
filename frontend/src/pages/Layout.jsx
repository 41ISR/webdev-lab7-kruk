import { Outlet } from 'react-router-dom'
import { useEffect } from 'react'
import NavBar from '../components/NavBar'
import { useAuthStore } from '../store/authStore'

export default function Layout() {
  const checkAuth = useAuthStore((state) => state.checkAuth)

  useEffect(() => {
    checkAuth()
  }, [checkAuth])

  return (
    <div className="app">
      <NavBar />
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  )
}
