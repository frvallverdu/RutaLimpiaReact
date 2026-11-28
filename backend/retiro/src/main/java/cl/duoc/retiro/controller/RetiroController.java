package cl.duoc.retiro.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import cl.duoc.retiro.model.SolicitudRetiro;
import cl.duoc.retiro.service.RetiroService;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/retiros")
@CrossOrigin(origins = "http://localhost:5173")
public class RetiroController {

    private final RetiroService service;

    public RetiroController(RetiroService service) {
        this.service = service;
    }

    @PostMapping
    public ResponseEntity<SolicitudRetiro> guardar(@Valid @RequestBody SolicitudRetiro solicitud) {
        SolicitudRetiro guardada = service.guardar(solicitud);
        return ResponseEntity.status(HttpStatus.CREATED).body(guardada);
    }

    @GetMapping
    public List<SolicitudRetiro> listar() {
        return service.listar();
    }
}
