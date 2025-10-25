// Componente de Rodapé (Footer)
import "./Footer.css"; // Importa o CSS (opcional)
function Footer() {
 return (
 <footer className="footer">
 <p>&copy; {new Date().getFullYear()} Kauan Torres - Todos os
direitos reservados.</p>
 </footer>
 );
}
export default Footer;
