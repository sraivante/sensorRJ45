package com.industrial.monitor.dto;

import com.industrial.monitor.domain.entity.Sensor;
import com.industrial.monitor.domain.enums.DataType;
import com.industrial.monitor.domain.enums.SensorStatus;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class SensorDto {
    private Long id;
    private String name;
    private SensorTypeDto sensorType;
    private Integer modbusUnitId;
    private Integer modbusRegisterAddress;
    private Integer modbusRegisterCount;
    private DataType dataType;
    private Double scaleFactor;
    private Double offsetValue;
    private SensorStatus status;
    private String location;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    public static SensorDto from(Sensor entity) {
        return new SensorDto(
                entity.getId(),
                entity.getName(),
                SensorTypeDto.from(entity.getSensorType()),
                entity.getModbusUnitId(),
                entity.getModbusRegisterAddress(),
                entity.getModbusRegisterCount(),
                entity.getDataType(),
                entity.getScaleFactor(),
                entity.getOffsetValue(),
                entity.getStatus(),
                entity.getLocation(),
                entity.getCreatedAt(),
                entity.getUpdatedAt()
        );
    }
}
