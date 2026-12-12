import { useEffect, useState } from "react";
import { Alert, Card, Col, Container, Row, Spinner, } from "react-bootstrap";
import { Link } from "react-router";
import { meteoAttuale } from "../services/meteoApi";

const cittaPredefinite = ["Bari", "Napoli", "Roma", "Firenze", "Milano", "Torino"];

const Home = () => {
    const [meteoCitta, setMeteoCitta] = useState([])
    const [isLoading, setIsLoading] = useState(true)
    const [fetchError, setFetchError] = useState(null)

    useEffect(() => {
        const recuperaMeteoCitta = async () => {
            try {
                const risultati = await Promise.allSettled(
                    cittaPredefinite.map((citta) => meteoAttuale(citta))
                );
                setMeteoCitta(risultati);
                console.log(risultati);
            } catch (error) {
                setFetchError(error.message);
            } finally {
                setIsLoading(false);
            }
        };
        recuperaMeteoCitta();
    }, []);
    return (
        <Container className="py-2">
            <section className="text-center">
                <h1>Benvenuto/a su Meteo App!</h1>
                <p>Qui potrai scoprire che tempo fa in tutto il mondo.</p>
            </section>
            <section>
                <h2 className="mb-4">Città predefinite</h2>
                {fetchError && (
                    <Alert variant="danger">
                        {fetchError}
                    </Alert>
                )}
                <Row className="g-3">
                    {cittaPredefinite.map((citta, indice) => {
                        const risultato = meteoCitta[indice];

                        const meteo = risultato?.status === "fulfilled"
                            ? risultato.value
                            : null;

                        return (
                            <Col key={citta} xs={12} md={6} lg={4}>
                                <Card className="text-center">
                                    <Card.Body>
                                        <Card.Title as="h3">{citta}</Card.Title>
                                        {isLoading && (
                                            <Spinner animation="border" variant="primary" />
                                        )}
                                        {meteo && (
                                            <>
                                                <Card.Img
                                                    src={`https://openweathermap.org/img/wn/${meteo.weather[0].icon}@2x.png`}
                                                    alt={meteo.weather[0].description}
                                                    style={{ width: "100px" }}
                                                />
                                                <p>{meteo.weather[0].description}</p>
                                            </>
                                        )}
                                        <Card.Text><Link to={`/meteo/${citta}`} className="btn btn-primary">Guarda il meteo</Link></Card.Text>
                                    </Card.Body>
                                </Card>
                            </Col>
                        )
                    })}
                </Row>
            </section>
        </Container>
    )
}
export default Home;