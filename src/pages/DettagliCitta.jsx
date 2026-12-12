import { useEffect, useState } from "react";
import { Alert, Card, Col, Container, Row, Spinner } from "react-bootstrap";
import { TiHome } from "react-icons/ti";
import { Link, useParams } from "react-router";
import { meteoAttuale, previsioniMeteo } from "../services/meteoApi"
import Previsioni from "../components/Previsioni";


const DettagliCitta = () => {
    const { nomeCitta } = useParams()
    const [meteo, setMeteo] = useState(null);
    const [previsioni, setPrevisioni] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [fetchError, setFetchError] = useState(null);
    useEffect(() => {
        const recuperaMeteo = async () => {
            setIsLoading(true);
            setFetchError(null);

            try {
                const [dataMeteo, dataPrevisioni] = await Promise.allSettled([
                    meteoAttuale(nomeCitta),
                    previsioniMeteo(nomeCitta)
                ])
                if (dataMeteo.status === "fulfilled") {
                    setMeteo(dataMeteo.value);
                    console.log(dataMeteo.value)
                } else {
                    setMeteo(null);
                    setFetchError("Impossibile recuperare il meteo attuale");
                }
                //salva le previsioni se la richiesta è riuscita
                if (dataPrevisioni.status === "fulfilled") {
                    setPrevisioni(dataPrevisioni.value);
                    console.log(dataPrevisioni.value)
                } else {
                    //rimuove eventuali previsioni della città precedente
                    setPrevisioni(null);
                    //se esiste già un errore, aggiunge il nuovo mess senza sovrascrivere il prec.
                    setFetchError(prev => prev
                        ? prev + ". Impossibile recuperare le previsioni"
                        : "Impossibile recuperare le previsioni"
                    );
                }
            } catch (error) {
                setFetchError(error.message)
            } finally {
                setIsLoading(false)
            }
        }
        recuperaMeteo();
    }, [nomeCitta])

    return (
        <Container className="py-2">
            <h1>Meteo {nomeCitta}</h1>
            {isLoading && (
                <Spinner animation="border" role="status" variant="primary">
                    <span className="visually-hidden">Caricamento in corso...</span>
                </Spinner>
            )}
            {fetchError && (
                <Alert variant="danger">
                    {fetchError}
                </Alert>
            )}
            {meteo && (
                <Card>
                    <Card.Body>
                        <Row className="align-items-center">
                            <Col xs={8} className="fs-5">
                                <Card.Title><h2 className="fw-bold">{meteo.name}</h2></Card.Title>

                                <h3 className="fw-bold">{Math.round(meteo.main.temp)}°C</h3>
                                <p>Temperatura massima: {Math.round(meteo.main.temp_max)}°C</p>
                                <p>Temperatura minima: {Math.round(meteo.main.temp_min)}°C</p>
                                <p>Temperatura percepita: {Math.round(meteo.main.feels_like)}°C</p>
                                <p>Umidità: {meteo.main.humidity}%</p>
                                <p>Condizioni: {meteo.weather[0].description}</p>
                                {/* conversione vento in km orari da m/s...bisogna moltiplicare *3.6 */}
                                <p>Vento: {Math.round(meteo.wind.speed * 3.6)} km/h</p>
                                <p>Pressione atmosferica: {meteo.main.pressure}hPa</p>
                                <p>Visibilità: {meteo.visibility / 1000} km</p>
                                <p>
                                    Alba: {new Date((meteo.sys.sunrise + meteo.timezone) * 1000)
                                        .toLocaleTimeString("it-IT", {
                                            hour: "2-digit",
                                            minute: "2-digit",
                                            timeZone: "UTC"
                                        })}
                                </p>
                                <p>
                                    Tramonto: {new Date((meteo.sys.sunset + meteo.timezone) * 1000)
                                        .toLocaleTimeString("it-IT", {
                                            hour: "2-digit",
                                            minute: "2-digit",
                                            timeZone: "UTC"
                                        })}
                                </p>
                            </Col>
                            <Col xs={4} className="text-center">
                                <Card.Img
                                    src={`https://openweathermap.org/img/wn/${meteo.weather[0].icon}@4x.png`}
                                    alt={meteo.weather[0].description}
                                    style={{ maxWidth: "200px" }}
                                />
                            </Col>
                        </Row>
                    </Card.Body>
                </Card>
            )}
            {previsioni && (
                <Previsioni previsioni={previsioni} />
            )}
            <Link to='/' className="btn btn-primary d-inline-flex align-items-center mt-4">
                <TiHome /> Torna alla Home
            </Link>
        </Container>
    )
}
export default DettagliCitta;