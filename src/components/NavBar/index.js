import './index.css'

const NavBar = props => {
  const {score, topScore} = props
  return (
    <nav className="nav-container">
      <div className="nav-container">
        <img
          src="https://assets.ccbp.in/frontend/react-js/game-logo-img.png"
          alt="emoji game"
          className="logo"
        />
        <h1 className="logo-text">Emoji Game</h1>
      </div>
      <div className="nav-container">
        <p className="score-text">Score : {score}</p>
        <p className="score-text">Top Score : {topScore}</p>
      </div>
    </nav>
  )
}

export default NavBar
