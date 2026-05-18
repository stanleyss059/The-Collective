import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../service/superbase'
import './Home.css'

function Home() {
  const navigate = useNavigate()
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    checkUser()
  }, [])

  const checkUser = async () => {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      navigate('/login')
      return
    }
    setUser(user)
    setLoading(false)
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
    navigate('/login')
  }

  if (loading) {
    return <div className="loading">Loading...</div>
  }

  return (
    <div className="home-container">
      <div className="home-header">
        <h1>Welcome, {user?.user_metadata?.name || 'User'}!</h1>
        <button onClick={handleLogout} className="logout-btn">Logout</button>
      </div>
      <div className="home-content">
        <div className="welcome-card">
          <h2>Dashboard</h2>
          <p>You are now logged in to your account.</p>
          <div className="user-info">
            <p><strong>Email:</strong> {user?.email}</p>
            <p><strong>User ID:</strong> {user?.id}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home
