package cl.duoc.retiro.service;

import java.util.List;

import org.springframework.stereotype.Service;

import cl.duoc.retiro.model.SolicitudRetiro;
import cl.duoc.retiro.repository.SolicitudRetiroRepository;

@Service
public class RetiroService {

    private final SolicitudRetiroRepository repository;

    public RetiroService(SolicitudRetiroRepository repository) {
        this.repository = repository;
    }

    public SolicitudRetiro guardar(SolicitudRetiro solicitud) {
        solicitud.setId(null);
        solicitud.setEstado("PENDIENTE");
        return repository.save(solicitud);
    }

    public List<SolicitudRetiro> listar() {
        return repository.findAll();
    }
}
