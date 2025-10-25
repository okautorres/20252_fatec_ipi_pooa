import './PageStyles.css'; 

function Home() {
  return (
    <div className="page-content">
      <h1>Bem-vindo ao Portal de Viagens</h1>
      <p>
        Explore os destinos mais incríveis do mundo conosco. Navegue pelo nosso
        portal para descobrir maravilhas culturais, paisagens de tirar o fôlego
        e aventuras inesquecíveis.
      </p>
      <img src="https://via.placeholder.com/600x300.png?text=Mapa+Mundi+Estilizado" alt="Mapa de viagens" style={{marginTop: '1.5rem'}} />
    </div>
  )
}

export default Home