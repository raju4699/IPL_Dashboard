import {Component} from 'react'
import Loader from 'react-loader-spinner'
import LatestMatch from '../LatestMatch'
import MatchCard from '../MatchCard'
import './index.css'

class TeamMatches extends Component {
  state = {
    teamMatches: {},
    isLoading: true,
    bgClassName: '',
  }

  componentDidMount() {
    this.getTeamMatchesDetails()
  }

  getTeamMatchesDetails = async () => {
    const {match} = this.props
    const {params} = match
    const {id} = params

    this.setState({
      bgClassName: id.toLowerCase(),
    })

    const response = await fetch(`https://apis.ccbp.in/ipl/${id}`)
    const data = await response.json()
    const formattedRecentMatches = data.recent_matches.map(each => ({
      id: each.id,
      competingTeam: each.competing_team,
      competingTeamLogo: each.competing_team_logo,
      result: each.result,
      matchStatus: each.match_status,
    }))
    const formattedLatestMatchDetails = {
      umpires: data.latest_match_details.umpires,
      result: data.latest_match_details.result,
      manOfTheMatch: data.latest_match_details.man_of_the_match,
      id: data.latest_match_details.id,
      date: data.latest_match_details.date,
      venue: data.latest_match_details.venue,
      competingTeam: data.latest_match_details.competing_team,
      competingTeamLogo: data.latest_match_details.competing_team_logo,
      firstInnings: data.latest_match_details.first_innings,
      secondInnings: data.latest_match_details.second_innings,
      matchStatus: data.latest_match_details.match_status,
    }

    const formattedData = {
      teamBannerUrl: data.team_banner_url,
      latestMatchDetails: formattedLatestMatchDetails,
      recentMatches: formattedRecentMatches,
    }

    this.setState({
      teamMatches: formattedData,
      isLoading: false,
      bgClassName: id.toLowerCase(),
    })
  }

  render() {
    const {teamMatches, isLoading, bgClassName} = this.state
    const {teamBannerUrl, latestMatchDetails, recentMatches} = teamMatches

    return (
      <div className={`bg-teamMatches-container ${bgClassName}`}>
        {isLoading ? (
          <div data-testid="loader">
            <Loader type="Oval" color="#ffffff" height={50} width={50} />
          </div>
        ) : (
          <div className="content-teamMatches-container">
            <img
              alt="team banner"
              className="banner-image"
              src={teamBannerUrl}
            />
            <h1 className="latest-matches-heading">Latest Matches</h1>
            <LatestMatch
              key={latestMatchDetails.id}
              latestMatchDetails={latestMatchDetails}
            />
            <ul className="match-card-container">
              {recentMatches.map(each => (
                <MatchCard key={each.id} recentMatchDetails={each} />
              ))}
            </ul>
          </div>
        )}
      </div>
    )
  }
}

export default TeamMatches
