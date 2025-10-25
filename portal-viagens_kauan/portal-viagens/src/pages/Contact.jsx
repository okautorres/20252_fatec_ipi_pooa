import './PageStyles.css';

const formStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem',
  textAlign: 'left',
};
const inputStyle = {
  padding: '0.8rem',
  fontSize: '1rem',
  border: '1px solid #ccc',
  borderRadius: '5px',
};
const buttonStyle = {
  padding: '0.8rem',
  fontSize: '1rem',
  border: 'none',
  borderRadius: '5px',
  backgroundColor: '#003366',
  color: 'white',
  cursor: 'pointer',
  transition: 'background-color 0.3s',
};

function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Mensagem enviada! (Simulação)');
  };

  return (
    <div className="page-content" style={{maxWidth: '600px'}}>
      <h1>Entre em Contato</h1>
      <p>Tem dúvidas ou sugestões? Envie-nos uma mensagem!</p>
      
      <form style={formStyle} onSubmit={handleSubmit}>
        <label htmlFor="name">Nome:</label>
        <input type="text" id="name" required style={inputStyle} />
        
        <label htmlFor="email">E-mail:</label>
        <input type="email" id="email" required style={inputStyle} />
        
        <label htmlFor="message">Mensagem:</label>
        <textarea id="message" rows="5" required style={inputStyle}></textarea>
        
        <button type="submit" style={buttonStyle} 
          onMouseOver={(e) => e.target.style.backgroundColor = '#0055a5'}
          onMouseOut={(e) => e.target.style.backgroundColor = '#003366'}>
          Enviar
        </button>
      </form>
    </div>
  )
}

export default Contact