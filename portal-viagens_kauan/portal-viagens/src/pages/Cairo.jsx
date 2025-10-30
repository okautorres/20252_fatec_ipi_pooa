import './PageStyles.css';
import cairoImage from './../assets/imgs/cairo.jpg';
import sacaraImage from './../assets/imgs/sacara.jpg';
import museumImage from './../assets/imgs/museuegipicio.jpg';
import gizaImage from './../assets/imgs/gize.jpg';
import historicCairoImage from './../assets/imgs/historico.jpg';
import copticCairoImage from './../assets/imgs/copta.jpg';



function Cairo() {
  return (
    <div className="page-content">
      <h1>Cairo, Egito</h1>
      <img src={cairoImage}/>
<p>
        A capital do Egito, Cairo, é uma metrópole vibrante e vasta, onde o presente agitado encontra um passado de milênios. É o ponto de partida indispensável para explorar as maravilhas do Egito Antigo e, ao mesmo tempo, um centro pulsante da história islâmica.
      </p>

      {/* 1. O Complexo de Gizé */}
      <h2>1. O Complexo de Gizé</h2>
      <img src={gizaImage}/>
      <p>
        A atração mais famosa do mundo, tecnicamente localizada em Gizé, nos arredores do Cairo. Este planalto desértico abriga os monumentos mais icônicos do Egito Antigo.
      </p>
      <ul>
        <li>
          <strong>A Grande Pirâmide de Quéops:</strong> A maior, mais antiga e a única das Sete Maravilhas do Mundo Antigo que ainda existe. Sua escala e precisão de engenharia são impressionantes.
        </li>
        <li>
          <strong>As Pirâmides de Quéfren e Miquerinos:</strong> As outras duas grandes pirâmides que completam o trio principal, cada uma com seus próprios templos e complexos funerários.
        </li>
        <li>
          <strong>A Grande Esfinge:</strong> A colossal estátua com corpo de leão e cabeça humana (provavelmente do faraó Quéfren) que "guarda" o planalto de Gizé.
        </li>
      </ul>

      {/* 2. Sacará (Saqqara) */}
      <h2>2. Sacará (Saqqara)</h2>
      <img src={sacaraImage}/>
      <p>
        Muitas vezes ofuscada por Gizé, Sacará é um patrimônio histórico crucial e a necrópole (cidade dos mortos) da antiga capital, Mênfis. Foi aqui que a arquitetura das pirâmides <em>começou</em>.
      </p>
      <p>
        <strong>Destaque Principal:</strong> O local abriga a <strong>Pirâmide de Degraus de Djoser</strong>. Construída pelo lendário arquiteto Imhotep, é considerada a primeira pirâmide do Egito e a mais antiga grande estrutura de pedra do mundo.
      </p>

      {/* 3. Museu Egípcio */}
      <h2>3. O Museu Egípcio</h2>
      <img src={museumImage}/>
      <p>
        Para entender o patrimônio histórico local, uma visita ao museu é obrigatória. O histórico museu na Praça Tahrir (ou o novo <strong>Grande Museu Egípcio - GEM</strong>, em Gizé) abriga a maior coleção de antiguidades faraônicas do mundo.
      </p>
      <p>
        <strong>Patrimônio Inestimável:</strong> O destaque absoluto é a coleção de tesouros encontrados no túmulo de <strong>Tutankhamon</strong>, incluindo sua icônica máscara funerária de ouro maciço.
      </p>

      {/* 4. Cairo Histórico (Cairo Islâmico) */}
      <h2>4. Cairo Histórico (Cairo Islâmico)</h2>
      <img src={historicCairoImage}/>
      <p>
        Designado como Patrimônio Mundial da UNESCO, esta área é o coração medieval da cidade e mostra um lado completamente diferente da história egípcia, com centenas de mesquitas, tumbas e mercados antigos.
      </p>
      <ul>
        <li>
          <strong>Khan El-Khalili:</strong> Um famoso e vibrante bazar que funciona há séculos. É um labirinto de vielas com lojas de especiarias, perfumes, joias e artesanato.
        </li>
        <li>
          <strong>A Cidadela de Saladino:</strong> Uma imponente fortaleza medieval que oferece vistas panorâmicas da cidade. Dentro dela fica a bela <strong>Mesquita de Muhammad Ali</strong>, ou Mesquita de Alabastro.
        </li>
      </ul>

      {/* 5. Cairo Copta (Bairro Copta) */}
      <h2>5. Cairo Copta (Bairro Copta)</h2>
      <img src={copticCairoImage}/>
      <p>
        Esta parte da cidade é um pilar do patrimônio histórico local, anterior à chegada do Islã. É uma área de grande importância para a história cristã, construída ao redor da antiga Fortaleza da Babilônia.
      </p>
      <p>
        <strong>Destaques:</strong> A área abriga algumas das igrejas mais antigas do Egito, incluindo a famosa <strong>Igreja Suspensa (Hanging Church)</strong>, chamada assim por ter sido construída sobre as torres de um antigo portão da fortaleza romana.
      </p>
    </div>
  )
}

export default Cairo