package com.industrial.monitor.dto;

import com.industrial.monitor.domain.enums.DataType;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class SensorConfigRequest {

    @NotBlank(message = "Sensor name is required")
    private String name;

    @NotNull(message = "Sensor type ID is required")
    private Long sensorTypeId;

    @NotNull(message = "Modbus unit ID is required")
    @Min(value = 1, message = "Modbus unit ID must be between 1 and 247")
    @Max(value = 247, message = "Modbus unit ID must be between 1 and 247")
    private Integer modbusUnitId;

    @NotNull(message = "Modbus register address is required")
    @Min(value = 0, message = "Register address must be >= 0")
    private Integer modbusRegisterAddress;

    @NotNull(message = "Data type is required")
    private DataType dataType;

    private Double scaleFactor = 1.0;
    private Double offsetValue = 0.0;
    private String location;
}
