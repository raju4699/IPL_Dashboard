import './index.css'

const MatchCard = props => {
  const {recentMatchDetails} = props
  const {
    competingTeam,
    competingTeamLogo,
    result,
    matchStatus,
  } = recentMatchDetails

  const statusClass = matchStatus === 'Won' ? 'won-result' : 'lose-result'

  return (
    <li className="match-card-list-item">
      <img
        alt={`competing team ${competingTeam}`}
        className="match-card-logo"
        src={competingTeamLogo}
      />
      <p className="match-card-team">{competingTeam}</p>
      <p className="match-card-result">{result}</p>
      <p className={`match-card-status ${statusClass}`}>{matchStatus}</p>
    </li>
  )
}

export default MatchCard
