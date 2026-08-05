import './index.css'

const WinOrLoseCard = props => {
  const {score, isReset, isWon} = props

  const imgUrl = isWon
    ? 'https://assets.ccbp.in/frontend/react-js/won-game-img.png'
    : 'https://assets.ccbp.in/frontend/react-js/lose-game-img.png'

  const onClickReset = () => {
    isReset()
  }

  const resultStatus = isWon ? 'You Won' : 'You Lose'
  const resultProgress = isWon ? 'Best Score' : 'Score'

  return (
    <div className="result-container">
      <img src={imgUrl} alt="result" className="result-iamge" />
      <div className="result-content">
        <h1 className="result-text">{resultStatus}</h1>
        <p className="result-details">{resultProgress}</p>
        <p className="scores-gained">{score}/12</p>
        <button type="button" className="play-again-btn" onClick={onClickReset}>
          Play Again
        </button>
      </div>
    </div>
  )
}

export default WinOrLoseCard
