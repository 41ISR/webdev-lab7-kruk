import { useMessagesStore } from '../store/messagesStore'
import MessageCard from './MessageCard'

export default function Feed() {
  const { messages, loading } = useMessagesStore()

  if (loading) {
    return <div className="loading">Загрузка...</div>
  }

  if (messages.length === 0) {
    return <div className="empty-state">Пока нет сообщений. Будьте первым!</div>
  }

  return (
    <div className="feed">
      {messages.map((message) => (
        <MessageCard key={message.id} message={message} />
      ))}
    </div>
  )
}
