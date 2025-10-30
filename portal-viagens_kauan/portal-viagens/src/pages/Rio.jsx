import './PageStyles.css';
import rioImage from './../assets/imgs/rio.jpeg';
import corcovadoImage from './../assets/imgs/corcovado.jpg';
import paoDeAcucarImage from './../assets/imgs/pao.jpg';
import copacabanaImage from './../assets/imgs/copacabana.jpg';
import tijucaImage from './../assets/imgs/parque.jpg';
import jardimBotanicoImage from './../assets/imgs/jardim.jpg';

function Rio() {
  return (
    <div className="page-content">
      <h1>Rio de Janeiro, Brasil</h1>
      <img src={rioImage}/>
      <p>
        Conhecida mundialmente como a <em>"Cidade Maravilhosa"</em>, o Rio de Janeiro é uma cidade onde a metrópole pulsante encontra uma natureza espetacular. Suas montanhas de granito, florestas tropicais urbanas e praias icônicas criam um cenário único no mundo.
      </p>

      {/* 1. Cristo Redentor e Corcovado */}
      <h2>1. Cristo Redentor e Corcovado</h2>
      <img src={corcovadoImage}/>
      <p>
        O <strong>Cristo Redentor</strong> é o símbolo mais famoso do Brasil e uma das Sete Maravilhas do Mundo Moderno. A estátua de Art Déco está localizada no topo do Morro do Corcovado, a 710 metros de altura.
      </p>
      <p>
        <strong>A Experiência:</strong> O passeio até o topo, feito pelo histórico Trem do Corcovado, já é uma atração, atravessando a densa vegetação do Parque Nacional da Tijuca.
      </p>
      <p>
        <strong>Beleza Natural:</strong> Do cume, a vista panorâmica de 360 graus é talvez a mais impressionante do mundo, cobrindo a Baía de Guanabara, o Pão de Açúcar, as praias da Zona Sul e a Lagoa Rodrigo de Freitas.
      </p>

      {/* 2. Pão de Açúcar */}
      <h2>2. Pão de Açúcar</h2>
      <img src={paoDeAcucarImage}/>
      <p>
        Um complexo de morros de granito que se eleva diretamente do mar na entrada da Baía de Guanabara. O Pão de Açúcar é uma das paisagens mais emblemáticas da cidade.
      </p>
      <p>
        <strong>O que fazer:</strong> A subida é feita pelo famoso <strong>"Bondinho"</strong>, um teleférico dividido em duas etapas (Morro da Urca e Pão de Açúcar).
      </p>
      <p>
        <strong>Beleza Natural:</strong> Oferece vistas espetaculares da praia de Copacabana, da enseada de Botafogo e do Cristo Redentor ao longe. É um local mundialmente famoso para assistir ao pôr do sol.
      </p>

      {/* 3. Praias (Copacabana e Ipanema) */}
      <h2>3. As Praias Icônicas: Copacabana e Ipanema</h2>
      <img src={copacabanaImage}/>
      <p>
        As praias do Rio são mais do que locais de banho de sol; são o coração da cultura social da cidade.
      </p>
      <ul>
        <li>
          <strong>Copacabana:</strong> Famosa pelo seu calçadão em mosaico português em forma de ondas, a "Princesinha do Mar" é vibrante, cheia de quiosques, hotéis históricos (como o Copacabana Palace) e energia.
        </li>
        <li>
          <strong>Ipanema:</strong> Separada de Copacabana pela Pedra do Arpoador, Ipanema é conhecida por seu charme e sofisticação, imortalizada pela música "Garota de Ipanema". Ao fundo, a vista do Morro Dois Irmãos completa o cenário perfeito.
        </li>
      </ul>

      {/* 4. Parque Nacional da Tijuca */}
      <h2>4. Parque Nacional da Tijuca</h2>
      <img src={tijucaImage}/>
      <p>
        O Rio de Janeiro abriga uma das maiores florestas urbanas replantadas do mundo, um exemplo impressionante de recuperação da Mata Atlântica.
      </p>
      <p>
        <strong>Beleza Natural:</strong> O parque é um verdadeiro playground para amantes da natureza, oferecendo centenas de trilhas, cachoeiras (como a Cascatinha Taunay) e mirantes.
      </p>
      <p>
        <strong>Atrações no Parque:</strong> Além do Corcovado (que fica dentro do parque), locais como a <strong>Vista Chinesa</strong> e a <strong>Pedra Bonita</strong> (de onde saem voos de asa-delta) oferecem vistas incríveis da integração entre cidade e floresta.
      </p>

      {/* 5. Jardim Botânico */}
      <h2>5. Jardim Botânico</h2>
      <img src={jardimBotanicoImage}/>
      <p>
        Fundado em 1808, o Jardim Botânico do Rio de Janeiro é um instituto de pesquisa e um santuário de biodiversidade. É um local de beleza serena e importância histórica.
      </p>
        <strong>Destaque:</strong> Sua atração mais famosa é a <strong>Aleia das Palmeiras-Imperiais</strong>, um corredor impressionante de palmeiras centenárias. O parque também abriga lagos com vitórias-régias, orquidários e bromeliários, oferecendo um refúgio tranquilo da agitação da cidade.
    </div>
  )
}

export default Rio