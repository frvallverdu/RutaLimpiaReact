import CampoFormulario from "../moleculas/CampoFormulario";
import CampoSelect from "../moleculas/CampoSelect";
import { useState } from "react";
import type { SubmitEvent } from "react";

function FormularioRetiro() {
    const [direccion, setDireccion] = useState("");
    const [tipo, setTipo] = useState("");
    const [peso, setPeso] = useState("");
    const [correo, setCorreo] = useState("");
    const [enviando, setEnviando] = useState(false);

    const manejarEnvio = async (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (enviando) return;

        const pesoNumero = Number(peso);

        if (direccion.trim() === "") {
            alert("El campo dirección no puede estar vacío");
            return;
        }

        if (tipo === "") {
            alert("Debe seleccionar un tipo de material");
            return;
        }

        if (peso.trim() === "" || !Number.isFinite(pesoNumero) || pesoNumero <= 0) {
            alert("Ingrese un peso válido");
            return;
        }

        if (correo.trim() === "") {
            alert("Debe ingresar su correo");
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) {
            alert("Ingrese un correo válido");
            return;
        }

        setEnviando(true);

        try {
            const respuesta = await fetch("http://localhost:8083/api/retiros", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    direccion: direccion.trim(),
                    tipoMaterial: tipo,
                    peso: pesoNumero,
                    correo: correo.trim(),
                }),
            });

            if (!respuesta.ok) {
                throw new Error(`Error HTTP ${respuesta.status}`);
            }

            alert("Solicitud de retiro ingresada correctamente");
            setDireccion("");
            setTipo("");
            setPeso("");
            setCorreo("");
        } catch (error) {
            console.error("Error al enviar la solicitud de retiro:", error);
            alert("No se pudo enviar la solicitud. Intente nuevamente.");
        } finally {
            setEnviando(false);
        }
    };

    return (
        <form onSubmit={manejarEnvio} noValidate>
            <CampoFormulario
                etiqueta="Dirección de retiro"
                tipo="text"
                nombre="direccion"
                valor={direccion}
                alCambiar={setDireccion}
            />

            <CampoSelect
                etiqueta="Tipo de material"
                nombre="tipo"
                valor={tipo}
                alCambiar={setTipo}
                opciones={[
                    { valor: "botellas", texto: "Botellas plásticas" },
                    { valor: "latas-vidrios", texto: "Latas y vidrios" },
                    { valor: "cartones-papeles", texto: "Cartones y papeles" },
                ]}
            />

            <CampoFormulario
                etiqueta="Peso"
                tipo="number"
                nombre="peso"
                valor={peso}
                alCambiar={setPeso}
            />

            <CampoFormulario
                etiqueta="Correo electrónico"
                tipo="email"
                nombre="correo"
                valor={correo}
                alCambiar={setCorreo}
            />

            <button
                type="submit"
                className="btn btn-success w-100"
                disabled={enviando}
            >
                {enviando ? "Enviando..." : "Cotizar retiro"}
            </button>
        </form>
    );
}

export default FormularioRetiro;
