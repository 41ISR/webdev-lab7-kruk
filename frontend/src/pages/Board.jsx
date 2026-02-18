import { useEffect, useState } from 'react'
import { useAuthStore } from '../store/authStore'
import { useMessagesStore } from '../store/messagesStore'
import MessageForm from '../components/MessageForm'
import Feed from '../components/Feed'
import { statsAPI } from '../api/api'

export default function Board() {
  const { isAuthenticated } = useAuthStore()
  const fetchMessages = useMessagesStore((state) => state.fetchMessages)
  const [stats, setStats] = useState(null)

  useEffect(() => {
    fetchMessages()
    loadStats()
  }, [fetchMessages])

  const loadStats = async () => {
    try {
      const { data } = await statsAPI.get()
      setStats(data)
    } catch (err) {
      console.error('Failed to load stats')
    }
  }

  return (
    <div className="board">
      <div className="board-header">
        <h1>Стена отзывов</h1>
        {stats && (
          <div className="stats">
            <span>📝 Сообщений: {stats.totalMessages}</span>
            <span>👥 Пользователей: {stats.totalUsers}</span>
            <span>❤️ Лайков: {stats.totalLikes}</span>
          </div>
        )}
      </div>
      {isAuthenticated ? (
        <MessageForm />
      ) : (
        <div className="auth-prompt">
          Войдите, чтобы оставить сообщение
        </div>
      )}
      <Feed />
    </div>
  )
}
