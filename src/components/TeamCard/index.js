import {Link} from 'react-router-dom'
import './index.css'

const TeamCard = props => {
  const {teamDetails} = props
  const {id, name, teamImageUrl} = teamDetails

  return (
    <Link className="linkElement" to={`/team-matches/${id}`}>
      <li className="team-card-list-item">
        <img alt={name} className="team-card-image" src={teamImageUrl} />
        <p className="team-card-heading">{name}</p>
      </li>
    </Link>
  )
}

export default TeamCard
