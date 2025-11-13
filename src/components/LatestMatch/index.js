import './index.css'

const LatestMatch = props => {
  const {latestMatchDetails} = props
  const {
    umpires,
    result,
    manOfTheMatch,
    date,
    venue,
    competingTeam,
    competingTeamLogo,
    firstInnings,
    secondInnings,
  } = latestMatchDetails

  return (
    <div className="latest-match-bg-container">
      <div className="latest-match-bg-sub-container">
        <div className="latest-match-left-text-container">
          <p className="latest-match-text-large">{competingTeam}</p>
          <p className="latest-match-text-large">{date}</p>
          <p className="latest-match-text-medium">{venue}</p>
          <p className="latest-match-text-medium">{result}</p>
        </div>
        <img
          alt={`latest match ${competingTeam}`}
          className="latest-match-image"
          src={competingTeamLogo}
        />
        <div className="latest-match-temp-text-container">
          <h1 className="latest-match-text-medium">First Innings</h1>
          <p className="latest-match-text-small">{firstInnings}</p>
          <h1 className="latest-match-text-medium">Second Innings</h1>
          <p className="latest-match-text-small">{secondInnings}</p>
          <h1 className="latest-match-text-medium">Man Of The Match</h1>
          <p className="latest-match-text-small">{manOfTheMatch}</p>
          <h1 className="latest-match-text-medium">Umpires</h1>
          <p className="latest-match-text-small">{umpires}</p>
        </div>
      </div>
      <hr className="horizontal-line" />
      <div className="latest-match-text-container">
        <h1 className="latest-match-text-medium">First Innings</h1>
        <p className="latest-match-text-small">{firstInnings}</p>
        <h1 className="latest-match-text-medium">Second Innings</h1>
        <p className="latest-match-text-small">{secondInnings}</p>
        <h1 className="latest-match-text-medium">Man Of The Match</h1>
        <p className="latest-match-text-small">{manOfTheMatch}</p>
        <h1 className="latest-match-text-medium">Umpires</h1>
        <p className="latest-match-text-small">{umpires}</p>
      </div>
    </div>
  )
}

export default LatestMatch
