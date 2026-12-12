import { Card, Col, Row } from "react-bootstrap";

const Previsioni = (props) => {
    const previsioniGiornaliere = props.previsioni.list.filter(
        (giorno) => giorno.dt_txt.includes("12:00:00")
    )
    console.log(previsioniGiornaliere)
    return (
        <section className="my-2">
            <h2>Previsioni dei prossimi giorni</h2>
            <Row className="g-3">
                {previsioniGiornaliere.map((giorno) => (
                    <Col key={giorno.dt} xs={12} md={6} lg>
                        <Card className="text-center h-100">
                            <Card.Img
                                variant="top"
                                src={`https://openweathermap.org/img/wn/${giorno.weather[0].icon}@2x.png`}
                                alt={giorno.weather[0].description}
                                className="mx-auto"
                                style={{ width: "100px" }}
                            />
                            <Card.Body>
                                <Card.Text className="fs-5">{giorno.weather[0].description}</Card.Text>
                                <Card.Text className="fw-bold fs-2">{Math.round(giorno.main.temp)} °C</Card.Text>
                                <Card.Title>{giorno.dt_txt.split(" ")[0].split("-").reverse().join("/")}</Card.Title>


                            </Card.Body>
                        </Card>
                    </Col>
                ))}

            </Row>
        </section>
    )
}
export default Previsioni;
