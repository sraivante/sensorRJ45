package com.industrial.monitor.domain.entity;

import com.industrial.monitor.domain.enums.DataType;
import com.industrial.monitor.domain.enums.SensorStatus;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;

@Entity
@Table(name = "sensor")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Sensor {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 100)
    private String name;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "sensor_type_id", nullable = false)
    private SensorType sensorType;

    @Column(name = "modbus_unit_id", nullable = false)
    private Integer modbusUnitId;

    @Column(name = "modbus_register_address", nullable = false)
    private Integer modbusRegisterAddress;

    @Column(name = "modbus_register_count", nullable = false)
    private Integer modbusRegisterCount;

    @Enumerated(EnumType.STRING)
    @Column(name = "data_type", nullable = false, length = 20)
    private DataType dataType;

    @Column(name = "scale_factor")
    private Double scaleFactor;

    @Column(name = "offset_value")
    private Double offsetValue;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private SensorStatus status;

    @Column(length = 255)
    private String location;

    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @Column(name = "updated_at", nullable = false)
    private LocalDateTime updatedAt;

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
        if (scaleFactor == null) scaleFactor = 1.0;
        if (offsetValue == null) offsetValue = 0.0;
        if (status == null) status = SensorStatus.ACTIVE;
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }
}
