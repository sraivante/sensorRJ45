package com.industrial.monitor.dto;

import com.industrial.monitor.domain.entity.SensorType;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class SensorTypeDto {
    private Long id;
    private String code;
    private String displayName;
    private String unit;
    private Double minValue;
    private Double maxValue;
    private String iconName;

    public static SensorTypeDto from(SensorType entity) {
        return new SensorTypeDto(
                entity.getId(),
                entity.getCode(),
                entity.getDisplayName(),
                entity.getUnit(),
                entity.getMinValue(),
                entity.getMaxValue(),
                entity.getIconName()
        );
    }
}
