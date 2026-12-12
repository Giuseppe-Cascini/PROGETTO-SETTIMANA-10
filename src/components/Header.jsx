import { Col, Container, Row } from "react-bootstrap";
import BarraDiricerca from "./BarraDiRicerca";
import { Link } from "react-router";


const Header = () => {
    return (
        <header className="bg-dark text-white py-3 sticky-top">
            <Container>
                <Row className="align-items-center g-3">
                    <Col xs={12} md={6}>
                        <Link to='/' className="text-white text-decoration-none">
                            <h1>🌦️Meteo App</h1>
                        </Link>
                    </Col>
                    <Col xs={12} md={6}>
                        <BarraDiricerca />
                    </Col>
                </Row>
            </Container>
        </header>
    )
}
export default Header;