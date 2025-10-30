import './PageStyles.css';

import yorkImage from './../assets/imgs/newyork.jpg';
import statueOfLibertyImage from './../assets/imgs/liberdade.jpg';
import timesSquareImage from './../assets/imgs/square.jpg';
import centralParkImage from './../assets/imgs/central.jpg';
import brooklynBridgeImage from './../assets/imgs/ponte.jpg';
import muse from './../assets/imgs/museu.jpg'; 

function NewYork() {
  return (
    <div className="page-content">
      <h1>Nova York, Estados Unidos</h1>
      <img src={yorkImage} />
      <p>
        A "Cidade que Nunca Dorme", Nova York é um centro global de finanças, cultura, arte e gastronomia. É uma metrópole vibrante, definida por seus arranha-céus icônicos, bairros distintos e uma energia inigualável.
      </p>

      {/* 1. Estátua da Liberdade */}
      <h2>1. Estátua da Liberdade</h2>
      <img src={statueOfLibertyImage}/>
      <p>
        Um símbolo universal da liberdade e da democracia, a <strong>Estátua da Liberdade</strong> foi um presente da França para os Estados Unidos em 1886. Ela está localizada na Liberty Island, recebendo visitantes de todo o mundo.
      </p>
      <p>
        <strong>O que fazer:</strong> É possível pegar uma balsa (geralmente saindo do Battery Park) para visitar a ilha, caminhar ao redor da base ou, com ingressos especiais (comprados com muita antecedência), subir até a coroa para uma vista única.
      </p>

      {/* 2. Times Square */}
      <h2>2. Times Square</h2>
      <img src={timesSquareImage}/>
      <p>
        Conhecida como "A Encruzilhada do Mundo", esta é a área mais movimentada e iluminada de Nova York. Famosa por seus enormes painéis publicitários de LED, teatros da <strong>Broadway</strong> e uma multidão constante, é o coração pulsante de Manhattan.
      </p>
      <p>
        <strong>Curiosidade:</strong> Existe uma regra de zoneamento que obriga os edifícios na Times Square a terem uma quantidade mínima de iluminação e letreiros luminosos, garantindo que a área mantenha sua aparência icônica.
      </p>

      {/* 3. Central Park */}
      <h2>3. Central Park</h2>
      <img src={centralParkImage}/>
      <p>
        Este vasto oásis urbano é o "pulmão" de Manhattan e um dos parques urbanos mais famosos do mundo. É um lugar para relaxar, praticar esportes, visitar memoriais e escapar da agitação da cidade.
      </p>
      <p>
        <strong>Destaques do Parque:</strong>
      </p>
      <ul>
        <li><strong>Strawberry Fields:</strong> Um memorial emocionante dedicado a John Lennon.</li>
        <li><strong>Bethesda Terrace and Fountain:</strong> Uma bela estrutura arquitetônica, frequentemente vista em filmes.</li>
        <li><strong>The Mall:</strong> Um grande e sombreado passeio ladeado por olmos americanos.</li>
      </ul>
      <p>
        <strong>Curiosidade:</strong> O Central Park não é uma área natural preservada; ele foi <em>inteiramente projetado e construído</em> pelo homem no século XIX.
      </p>

      {/* 4. Ponte do Brooklyn (Brooklyn Bridge) */}
      <h2>4. Ponte do Brooklyn</h2>
      <img src={brooklynBridgeImage}/>
      <p>
        Uma maravilha da engenharia do século XIX, a Ponte do Brooklyn foi a primeira ponte suspensa por cabos de aço do mundo. Ela conecta Manhattan ao Brooklyn sobre o East River e oferece vistas espetaculares do horizonte.
      </p>
      <p>
        <strong>O que fazer:</strong> A passarela de pedestres, que fica elevada acima do tráfego de carros, é um passeio imperdível. É recomendado caminhar do Brooklyn em direção a Manhattan para ter a melhor vista do <em>skyline</em>.
      </p>

      {/* 5. Memorial e Museu do 11 de Setembro */}
      <h2>5. Memorial e Museu do 11 de Setembro</h2>
      <img src={muse}/>
      <p>
        Localizado no local do antigo World Trade Center (o "Ground Zero"), este é um tributo solene e poderoso às vítimas dos ataques terroristas de 2001 e 1993.
      </p>
      <p>
        <strong>O Memorial:</strong> Consiste em duas enormes piscinas espelhadas, situadas nas pegadas exatas das Torres Gêmeas, com os nomes de todas as vítimas inscritos em bronze ao redor.
      </p>
      <p>
        <strong>O Museu:</strong> Uma experiência subterrânea que conta a história dos eventos através de artefatos, narrativas e exposições multimídia. É um lugar de profundo respeito e reflexão.
      </p>
    </div>
  )
}

export default NewYork