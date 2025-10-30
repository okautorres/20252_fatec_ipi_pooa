import DestinationCard from '../components/DestinationCard';
import './Home.css'; 

import parisImage from './../assets/imgs/paris.jpg';
import tokyoImage from './../assets/imgs/tokyo.jpg';
import newYorkImage from './../assets/imgs/newyork.jpg';
import rioImage from './../assets/imgs/rio.jpeg';
import cairoImage from './../assets/imgs/cairo.jpg';


function Home() {
  return (
    <div className="home-container">
      <div className="home-intro">
        <h1>Bem-vindo ao Portal de Viagens</h1>
        <p>
          Explore os destinos mais incríveis do mundo conosco. Clique em um
          destino abaixo para descobrir suas maravilhas!
        </p>
      </div>

      <div className="destination-grid">
        <DestinationCard
          title="Paris"
          description="A cidade luz. Romance, arte e a icônica Torre Eiffel esperam por você."
          imageUrl={parisImage}
          linkTo="/paris"
        />
        <DestinationCard
          title="Tóquio"
          description="Metrópole vibrante, onde o tradicional encontra o futurista. Uma experiência única."
          imageUrl={tokyoImage}
          linkTo="/tokyo"
        />
        <DestinationCard
          title="Nova York"
          description="A cidade que nunca dorme. Arranha-céus imponentes, cultura e entretenimento."
          imageUrl={newYorkImage}
          linkTo="/new-york"
        />
        <DestinationCard
          title="Rio de Janeiro"
          description="Belezas naturais deslumbrantes, praias famosas e o Cristo Redentor."
          imageUrl={rioImage}
          linkTo="/rio"
        />
        <DestinationCard
          title="Cairo"
          description="Viaje no tempo com as pirâmides e o rico patrimônio histórico do Egito."
          imageUrl={cairoImage}
          linkTo="/cairo"
        />
      </div>
    </div>
  );
}

export default Home;