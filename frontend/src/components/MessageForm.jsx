import { useState } from 'react'
import { useMessagesStore } from '../store/messagesStore'

export default function MessageForm() {
  const [content, setContent] = useState('')
  const [error, setError] = useState('')
  const createMessage = useMessagesStore((state) => state.createMessage)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (!content.trim()) {
      setError('Сообщение не может быть пустым')
      return
    }

    if (content.length > 500) {
      setError('Сообщение слишком длинное (макс 500 символов)')
      return
    }

    try {
      await createMessage(content)
      setContent('')
    } catch (err) {
      setError(err.response?.data?.error || 'Ошибка при создании сообщения')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="message-form">
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Поделитесь своим мнением..."
        maxLength={500}
        rows={3}
      />
      <div className="message-form-footer">
        <span className="char-count">{content.length}/500</span>
        <button type="submit" className="btn btn-primary">
          Отправить
        </button>
      </div>
      {error && <div className="error-message">{error}</div>}
    </form>
  )
}
