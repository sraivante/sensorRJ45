package com.industrial.monitor.repository;

import com.industrial.monitor.domain.entity.SensorType;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface SensorTypeRepository extends JpaRepository<SensorType, Long> {
    Optional<SensorType> findByCode(String code);
}
