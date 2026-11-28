package cl.duoc.retiro.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import cl.duoc.retiro.model.SolicitudRetiro;

@Repository
public interface SolicitudRetiroRepository extends JpaRepository<SolicitudRetiro, Long> {
}
