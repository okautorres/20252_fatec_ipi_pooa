// Não esqueça de importar seu CSS no topo do arquivo
import './PageStyles.css';
import tokyoImage from './../assets/imgs/tokyo.jpg';
import asakusaImage from './../assets/imgs/asakusa.jpg';
import sushiImage from './../assets/imgs/sushi.jpg';
import akihabaraImage from './../assets/imgs/akihabara.jpg';

function Toquio() {
  return (
    <div className="page-content">
      <h1>Tóquio, Japão</h1>
      <img 
        src={tokyoImage}
        alt="Vista panorâmica da cidade de Tóquio com a Tokyo Tower" 
      />
      <p>
        Tóquio é uma metrópole vibrante onde a <em>tradição milenar</em> encontra a <em>tecnologia futurista</em>. É uma cidade de contrastes, desde templos serenos e jardins tranquilos até arranha-céus iluminados por neon e uma cena gastronômica inigualável.
      </p>

      {/* 1. Cultura */}
      <h2>1. Cultura: Onde o Passado Encontra o Presente</h2>
      <img 
        src={asakusaImage}
        alt="O portão Kaminarimon do Templo Senso-ji em Asakusa" 
        className="destination-image" 
      />
      <p>
        A cultura de Tóquio é uma mistura fascinante. Você pode explorar o bairro histórico de <strong>Asakusa</strong>, lar do famoso <strong>Templo Senso-ji</strong>, um oásis de tranquilidade. A poucos quilômetros de distância, encontra-se o bairro de <strong>Harajuku</strong>, o epicentro da moda jovem e excêntrica do Japão.
      </p>
      <p>
        <strong>Destaques Culturais:</strong>
      </p>
      <ul>
        Visitar o Santuário Meiji, dedicado ao Imperador Meiji e à Imperatriz Shoken.
        Explorar os jardins do Palácio Imperial.
        Assistir a uma luta de sumô no estádio Ryogoku Kokugikan (em temporadas específicas).
      </ul>

      {/* 2. Gastronomia */}
      <h2>2. Gastronomia: Uma Capital Culinária</h2>
      <img 
        src={sushiImage}
        alt="Prato variado de sushi e sashimi frescos" 
        className="destination-image" 
      />
      <p>
        Tóquio é indiscutivelmente uma das melhores cidades do mundo para comer. A cidade possui mais estrelas Michelin do que qualquer outra. Desde barracas de <em>lámen (ramen)</em> em becos escondidos até os balcões de sushi mais exclusivos do mundo.
      </p>
      <p>
        <strong>O que experimentar:</strong>
      </p>
      <ul>
        <strong>Sushi e Sashimi:</strong> Visite o antigo mercado de peixes de Tsukiji (ou o novo, Toyosu) para o café da manhã mais fresco.
        <strong>Lámen:</strong> Cada bairro tem sua especialidade, seja Shio (sal), Shoyu (molho de soja) ou Tonkotsu (caldo de osso de porco).
        <strong>Izakayas:</strong> Os "pubs" japoneses, perfeitos para experimentar pequenos pratos (como yakitori) com saquê.
      </ul>

      {/* 3. Tecnologia */}
      <h2>3. Tecnologia: A Cidade do Futuro</h2>
      <img 
        src={akihabaraImage}
        alt="Luzes de neon e prédios altos no bairro de Akihabara à noite" 
        className="destination-image" 
      />
      <p>
        Tóquio é o playground da tecnologia. O bairro de <strong>Akihabara</strong>, conhecido como "Cidade Elétrica", é o centro da cultura otaku (animes e mangás) e o melhor lugar para encontrar eletrônicos de ponta, lojas de videogames e cafés temáticos.
      </p>
      <p>
        <strong>Destaques Tecnológicos:</strong>
      </p>
      <ul>
        Atravessar o <strong>Cruzamento de Shibuya</strong>, o cruzamento de pedestres mais movimentado do mundo.
        Ver os robôs no Robot Restaurant (ou explorar os novos cafés com robôs).
        Visitar o museu de arte digital <strong>teamLab Planets TOKYO</strong> para uma experiência imersiva e futurista.
      </ul>
    </div>
  )
}

export default Toquio;