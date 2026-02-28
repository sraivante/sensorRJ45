package com.industrial.monitor.dto;

import com.industrial.monitor.domain.entity.SensorReading;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class SensorReadingDto {
    private Long id;
    private Long sensorId;
    private String sensorName;
    private Double value;
    private Integer rawValue;
    private LocalDateTime timestamp;
    private String quality;
    private String unit;

    public static SensorReadingDto from(SensorReading entity) {
        return new SensorReadingDto(
                entity.getId(),
                entity.getSensor().getId(),
                entity.getSensor().getName(),
                entity.getValue(),
                entity.getRawValue(),
                entity.getTimestamp(),
                entity.getQuality(),
                entity.getSensor().getSensorType().getUnit()
        );
    }
}
