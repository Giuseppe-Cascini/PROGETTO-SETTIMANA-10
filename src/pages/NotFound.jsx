import { Container } from "react-bootstrap"
import { TiHome } from "react-icons/ti";
import { Link } from "react-router";

const NotFound = () => {
    return (
        <Container>
            <h1>Errore 404 - Pagina non trovata</h1>
            <p>La pagina che stai cercando non esiste</p>
            <Link to='/' className="btn btn-primary d-inline-flex align-items-center">
                <TiHome /> Torna alla Home
            </Link>
        </Container>
    )
}
export default NotFound;