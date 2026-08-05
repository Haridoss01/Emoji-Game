import {Component} from 'react'
import NavBar from '../NavBar'
import EmojiCard from '../EmojiCard'
import WinOrLoseCard from '../WinOrLoseCard'
import './index.css'

class EmojiGame extends Component {
  state = {topScore: 0, isPlaying: true, clickedEmojisList: []}

  shuffeledEmojiList = () => {
    const {emojisList} = this.props
    return emojisList.sort(() => Math.random() - 0.5)
  }

  onClickEmoji = id => {
    const {emojisList} = this.props
    const {clickedEmojisList} = this.state
    const isPresent = clickedEmojisList.includes(id)

    if (isPresent) {
      this.isTopScore(clickedEmojisList.length)
      return
    }

    const updatedList = [...clickedEmojisList, id]

    if (updatedList.length === emojisList.length) {
      // All unique emojis clicked: win
      this.setState(
        {
          clickedEmojisList: updatedList,
        },
        () => this.isTopScore(updatedList.length),
      )
      return
    }

    // Continue game
    this.setState({
      clickedEmojisList: updatedList,
    })
  }

  renderEmojigame = () => {
    const emojisList = this.shuffeledEmojiList()
    return (
      <ul className="emoji-list">
        {emojisList.map(each => (
          <EmojiCard
            key={each.id}
            emojiItem={each}
            onClickEmoji={this.onClickEmoji}
          />
        ))}
      </ul>
    )
  }

  isReset = () => {
    this.setState({isPlaying: true, clickedEmojisList: []})
  }

  isTopScore = currentScore => {
    const {topScore} = this.state
    const topScoreVal = Math.max(topScore, currentScore)
    this.setState({topScore: topScoreVal, isPlaying: false})
  }

  renderResult = () => {
    const {emojisList} = this.props
    const {clickedEmojisList} = this.state
    const isWon = emojisList.length === clickedEmojisList.length
    return (
      <WinOrLoseCard
        score={clickedEmojisList.length}
        isWon={isWon}
        isReset={this.isReset}
      />
    )
  }

  render() {
    const {clickedEmojisList, topScore, isPlaying} = this.state

    return (
      <div className="bg-container">
        <div className="nav-bar-conatiner">
          <NavBar score={clickedEmojisList.length} topScore={topScore} />
        </div>
        <div className="emoji-conatiner">
          {isPlaying ? this.renderEmojigame() : this.renderResult()}
        </div>
      </div>
    )
  }
}

export default EmojiGame
