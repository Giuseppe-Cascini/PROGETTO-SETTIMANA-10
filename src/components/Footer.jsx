import { Container } from "react-bootstrap";

const currentYear = new Date().getFullYear();

const Footer = () => {
    return (
        <Container fluid as= "footer" className="bg-dark text-light text-center py-3 mt-4">
            <p className="mb-0">© Meteo App - {currentYear} realizzata da Giuseppe Cascini</p>
            <p className="mb-0">Dati meteorologici forniti da OpenWeatherMap</p>
        </Container>
    )
}
export default Footer;