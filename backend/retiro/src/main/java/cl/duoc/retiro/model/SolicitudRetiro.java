package cl.duoc.retiro.model;

import java.math.BigDecimal;
import java.time.LocalDateTime;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.PrePersist;
import jakarta.persistence.Table;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Digits;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
@Entity
@Table(name = "retiro")
public class SolicitudRetiro {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "direccion", nullable = false, length = 200)
    @NotBlank
    @Size(max = 200)
    private String direccion;

    @Column(name = "tipo_material", nullable = false, length = 100)
    @NotBlank
    @Size(max = 100)
    private String tipoMaterial;

    @Column(name = "peso", nullable = false, precision = 10, scale = 2)
    @NotNull
    @Positive
    @Digits(integer = 8, fraction = 2)
    private BigDecimal peso;

    @Column(name = "correo", nullable = false, length = 150)
    @NotBlank
    @Email
    @Size(max = 150)
    private String correo;

    @Column(name = "estado", nullable = false, length = 20)
    private String estado = "PENDIENTE";

    @Column(name = "fecha_creacion", nullable = false, updatable = false)
    private LocalDateTime fechaCreacion;

    // Asigna automaticamente la fecha y hora antes de insertar el retiro.
    @PrePersist
    protected void asignarFechaCreacion() {
        this.fechaCreacion = LocalDateTime.now();
    }
}
