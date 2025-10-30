// Não esqueça de importar seu CSS no topo do arquivo
import './PageStyles.css';
import parisImage from './../assets/imgs/paris.jpg';
import eiffelImage from './../assets/imgs/eiffel.jpg';
import louvreImage from './../assets/imgs/louvre.jpg';
import notreDameImage from './../assets/imgs/catedral.jpg';
import arcDeTriompheImage from './../assets/imgs/arco.jpg';
import montmartreImage from './../assets/imgs/basilica.jpg';  

function Paris() {
  return (
    <div className="page-content">
      <h1>Paris, França</h1>
      <img src={parisImage}></img>
      <p>
        Paris, a <em>Cidade Luz</em>, é um destino que transborda arte, história e romance. Cada bairro conta uma história, desde suas avenidas grandiosas até suas vielas de paralelepípedos. Abaixo estão os detalhes dos seus pontos turísticos mais imperdíveis.
      </p>

      {/* 1. Torre Eiffel */}
      <h2>1. Torre Eiffel</h2>
      <img src={eiffelImage} alt="A Torre Eiffel num dia de sol em Paris" className="destination-image" />
      <p>
        O <em>símbolo indiscutível</em> de Paris e da França, esta monumental torre de ferro foi construída por Gustave Eiffel para a Exposição Universal de 1889.
      </p>
      <p>
        <strong>O que fazer:</strong> Os visitantes podem subir por elevador ou escadas para ter vistas panorâmicas espetaculares. Ela possui três níveis: o primeiro com piso de vidro, o segundo com restaurantes e o topo com um bar de champanhe.
      </p>
      <p>
        <strong>Destaque:</strong> À noite, a torre se ilumina com um brilho dourado e, a cada hora cheia, pisca com milhares de luzes estroboscópicas.
      </p>

      {/* 2. Museu do Louvre */}
      <h2>2. Museu do Louvre</h2>
      <img src={louvreImage} alt="A Pirâmide de Vidro na entrada do Museu do Louvre" className="destination-image" />
      <p>z
        O maior museu de arte do mundo é um marco histórico por si só. Alojado no <strong>Palácio do Louvre</strong>, sua entrada é marcada pela famosa <strong>Pirâmide de Vidro</strong>.
      </p>
      <p>
        <strong>Destaques Imperdíveis:</strong> A tríade mais famosa inclui:
      </p>
      <ul>
        <p>A enigmática <strong>"Mona psa"</strong> de Leonardo da Vinci.</p>
        <p>A majestosa escultura grega <strong>"Vitória de Samotrácia"</strong>.</p>
        <p>A icônica <strong>"Vênus de Milo"</strong>.</p>
      </ul>

      {/* 3. Catedral de Notre-Dame */}
      <h2>3. Catedral de Notre-Dame</h2>
      <img src={notreDameImage} alt="A Catedral de Notre-Dame vista do Rio Sena" className="destination-image" />
      <p>
        Uma obra-prima da arquitetura gótica francesa, localizada na <strong>Île de la Cité</strong>. Famosa por suas gárgulas, rosáceas e o cenário do romance "O Corcunda de Notre-Dame".
      </p>
      <p>
        <strong>Situação Atual:</strong> Após o incêndio de 2019, a catedral está em restauração. Visitar o exterior para admirar a resiliência do edifício continua sendo uma experiência poderosa.
      </p>

      {/* 4. Arco do Triunfo */}
      <h2>4. Arco do Triunfo</h2>
      <img src={arcDeTriompheImage} alt="O Arco do Triunfo no final da avenida Champs-Élysées" className="destination-image" />
      <p>
        Este monumento imponente foi encomendado por Napoleão Bonaparte para celebrar suas vitórias militares e fica na famosa avenida <strong>Champs-Élysées</strong>.
      </p>
      <p>
        <strong>O que fazer:</strong> É possível subir até o terraço no topo, que oferece uma das melhores vistas da cidade, incluindo o alinhamento perfeito da Champs-Élysées até o Louvre.
      </p>

      {/* 5. Montmartre e Sacré-Cœur */}
      <h2>5. Bairro de Montmartre e Basílica de Sacré-Cœur</h2>
      <img src={montmartreImage} alt="A Basílica de Sacré-Cœur no topo da colina de Montmartre" className="destination-image" />
      <p>
        Montmartre parece uma vila pitoresca no topo de uma colina, lar da boemia do século XIX. Perca-se nas ruas de paralelepípedos e descubra a <strong>Place du Tertre</strong>, cheia de artistas.
      </p>
      <p>
        <strong>Destaque:</strong> Coroando a colina está a <strong>Basílica de Sacré-Cœur</strong>. Feita de mármore branco, seus degraus oferecem uma vista panorâmica espetacular de Paris.
      </p>
    </div>
  )
}

export default Paris;