import { useState } from "react";
import { Form } from "react-bootstrap"
import { useNavigate } from "react-router";

const BarraDiricerca = () => {
    const [citta, setCitta] = useState("");
    const navigate = useNavigate();
    const handleSubmit = (e) => {
    e.preventDefault();

    if (!citta.trim()) return;

    navigate(`/meteo/${encodeURIComponent(citta.trim())}`);
};
    return (
        <Form className="d-flex gap-2" onSubmit={handleSubmit}>
            <Form.Control
                type="search"
                name="search"
                placeholder="Cerca una città..."
                aria-label="Cerca una città" 
                value={citta}
                onChange={(e) => setCitta(e.target.value)}/>
                
            <button type="submit" aria-label="Cerca" className="bg-white rounded-3 border-0 px-3">
                🔍
            </button>
        </Form>

    )
}
export default BarraDiricerca;