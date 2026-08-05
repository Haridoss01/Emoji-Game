import './index.css'

const EmojiCard = props => {
  const {emojiItem, onClickEmoji} = props
  const {id, emojiName, emojiUrl} = emojiItem

  const onTouchEmoji = () => {
    onClickEmoji(id)
  }

  return (
    <li key={id} className="emoji-card">
      <button type="button" className="emoji-btn" onClick={onTouchEmoji}>
        <img src={emojiUrl} alt={emojiName} className="emoji-image" />
      </button>
    </li>
  )
}

export default EmojiCard
