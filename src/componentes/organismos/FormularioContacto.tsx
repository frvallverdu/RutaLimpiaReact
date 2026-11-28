
import CampoFormulario from "../moleculas/CampoFormulario";
import { useState } from "react";

import type { SubmitEvent } from "react";

function FormularioContacto() {

    const [nombre, setNombre] = useState("");
    const [correo, setCorreo] = useState("");
    const [mensaje, setMensaje] = useState("");

    // Permite indicar que el mensaje se esta enviando.
    const [enviando, setEnviando] = useState(false);

    // Valida los datos al enviar el formulario
    const manejarEnvio = async (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();

        // Evita otro envio mientras la peticion esta en curso.
        if (enviando) return;

        if (nombre.trim() === "") {
            alert("Debe ingresar su nombre");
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

        if (mensaje.trim() === "") {
            alert("Debe ingresar un mensaje");
            return;
        }

        // Comienza el envio
        setEnviando(true);

        try {
            // Envia los datos del formulario a Spring Boot.
            const respuesta = await fetch(
                "http://localhost:8082/api/contactos",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        nombreCompleto: nombre.trim(),
                        correo: correo.trim(),
                        mensaje: mensaje.trim(),
                    }),
                }
            );

            // Comprueba que el backend haya aceptado la peticion.
            if (!respuesta.ok) {
                throw new Error(`Error HTTP ${respuesta.status}`);
            }

            alert("Formulario enviado correctamente");

            // Limpia los campos solo si se guardo correctamente.
            setNombre("");
            setCorreo("");
            setMensaje("");

        } catch (error) {
            console.error("Error al enviar el contacto: ", error);
            alert("No se pudo enviar el mensaje. Intente nuevamente.");

        } finally {
            setEnviando(false);
        }
    };

    return (
        <form onSubmit={manejarEnvio} noValidate>

            <CampoFormulario
                etiqueta="Nombre completo"
                tipo="text"
                nombre="nombre"
                valor={nombre}
                alCambiar={setNombre}
            />

            <CampoFormulario
                etiqueta="Correo electrónico"
                tipo="email"
                nombre="correo"
                valor={correo}
                alCambiar={setCorreo}
            />

            <CampoFormulario
                etiqueta="Mensaje"
                tipo="text"
                nombre="mensaje"
                valor={mensaje}
                alCambiar={setMensaje}
            />

            <button
                type="submit"
                className="btn btn-success w-100"
                disabled={enviando}
            >
                {enviando ? "Enviando..." : "Enviar mensaje"}
            </button>

        </form>
    );
}

export default FormularioContacto;
