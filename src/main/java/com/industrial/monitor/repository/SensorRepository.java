package com.industrial.monitor.repository;

import com.industrial.monitor.domain.entity.Sensor;
import com.industrial.monitor.domain.enums.SensorStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface SensorRepository extends JpaRepository<Sensor, Long> {
    List<Sensor> findByStatus(SensorStatus status);
    List<Sensor> findBySensorTypeCode(String code);
}
