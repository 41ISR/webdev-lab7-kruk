import { useAuthStore } from '../store/authStore'
import { useMessagesStore } from '../store/messagesStore'

export default function MessageCard({ message }) {
  const { user, isAuthenticated } = useAuthStore()
  const { deleteMessage, likeMessage, reportMessage } = useMessagesStore()

  const isOwner = user?.id === message.userId
  const isLiked = message.likedBy?.includes(user?.id)

  const handleDelete = async () => {
    if (window.confirm('Удалить это сообщение?')) {
      try {
        await deleteMessage(message.id)
      } catch (err) {
        alert('Ошибка при удалении')
      }
    }
  }

  const handleLike = async () => {
    if (!isAuthenticated) {
      alert('Войдите, чтобы поставить лайк')
      return
    }
    try {
      await likeMessage(message.id)
    } catch (err) {
      alert('Ошибка при лайке')
    }
  }

  const handleReport = async () => {
    if (!isAuthenticated) {
      alert('Войдите, чтобы пожаловаться')
      return
    }
    if (window.confirm('Пожаловаться на это сообщение?')) {
      try {
        await reportMessage(message.id)
        alert('Жалоба отправлена')
      } catch (err) {
        alert(err.response?.data?.error || 'Ошибка при отправке жалобы')
      }
    }
  }

  return (
    <div className="message-card">
      <div className="message-header">
        <span className="message-author">👤 {message.username}</span>
        <span className="message-date">
          {new Date(message.createdAt).toLocaleString('ru-RU')}
        </span>
      </div>
      <div className="message-content">{message.content}</div>
      <div className="message-actions">
        <button
          onClick={handleLike}
          className={`btn-icon ${isLiked ? 'liked' : ''}`}
          disabled={!isAuthenticated}
        >
          ❤️ {message.likes}
        </button>
        {isOwner && (
          <button onClick={handleDelete} className="btn-icon btn-danger">
            🗑️ Удалить
          </button>
        )}
        {!isOwner && isAuthenticated && (
          <button onClick={handleReport} className="btn-icon">
            ⚠️ Пожаловаться
          </button>
        )}
      </div>
    </div>
  )
}
