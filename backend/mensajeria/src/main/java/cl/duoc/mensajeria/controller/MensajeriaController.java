package cl.duoc.mensajeria.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import cl.duoc.mensajeria.model.Mensajeria;
import cl.duoc.mensajeria.service.MensajeriaService;

// Expone endpoints HTTP y devuelve los datos como JSON
@RestController 
// Ruta base para las peticiones de contactos.
@RequestMapping ("/api/contactos")
// Permite peticiones desde React.
// Ajustar si Vite utiliza otro puerto.
@CrossOrigin (origins = "http://localhost:5173")
public class MensajeriaController {
    private final MensajeriaService service;

    // Spring inyecta el servicio mediante el constructor.
    public MensajeriaController(MensajeriaService service) {
        this.service = service;
    }

    // POST: recibe un JSON y registra un nuevo contacto.
    @PostMapping 
    public ResponseEntity<Mensajeria> guardar(@RequestBody Mensajeria contacto) {
        Mensajeria guardado = service.guardar(contacto);

        // Devuelve el contacto guardado y el codigo HTTP 201 Created.
        return ResponseEntity
            .status(HttpStatus.CREATED)
            .body(guardado);
    }

    @GetMapping 
    public List<Mensajeria> listar() {
        return service.listar();
    }

}
