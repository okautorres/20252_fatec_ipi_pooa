import { Link } from 'react-router-dom';
import './DestinationCard.css';

function DestinationCard({ title, description, imageUrl, linkTo }) {
  return (
    <Link to={linkTo} className="destination-card">
      <img src={imageUrl} alt={title} className="destination-card-image" />
      <div className="destination-card-content">
        <h3>{title}</h3>
        <p>{description}</p>
        <span>Ver Destino &rarr;</span>
      </div>
    </Link>
  );
}

export default DestinationCard;