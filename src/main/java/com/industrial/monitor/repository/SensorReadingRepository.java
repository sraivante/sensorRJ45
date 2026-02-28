package com.industrial.monitor.repository;

import com.industrial.monitor.domain.entity.SensorReading;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

public interface SensorReadingRepository extends JpaRepository<SensorReading, Long> {

    @Query("SELECT r FROM SensorReading r WHERE r.sensor.id = :sensorId ORDER BY r.timestamp DESC")
    List<SensorReading> findRecentBySensorId(@Param("sensorId") Long sensorId, Pageable pageable);

    List<SensorReading> findBySensorIdAndTimestampBetweenOrderByTimestampAsc(
            Long sensorId, LocalDateTime from, LocalDateTime to);

    Optional<SensorReading> findFirstBySensorIdOrderByTimestampDesc(Long sensorId);
}
