package cl.duoc.mensajeria.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import cl.duoc.mensajeria.model.Mensajeria;

@Repository 
public interface MensajeriaRepository extends JpaRepository<Mensajeria, Long> {

}
