package com.industrial.monitor.service;

import com.industrial.monitor.domain.entity.SensorType;
import com.industrial.monitor.dto.SensorTypeDto;
import com.industrial.monitor.repository.SensorTypeRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class SensorTypeService {

    private final SensorTypeRepository sensorTypeRepository;

    public List<SensorTypeDto> getAllSensorTypes() {
        return sensorTypeRepository.findAll().stream()
                .map(SensorTypeDto::from)
                .toList();
    }

    public SensorTypeDto createSensorType(SensorTypeDto dto) {
        SensorType entity = new SensorType();
        entity.setCode(dto.getCode());
        entity.setDisplayName(dto.getDisplayName());
        entity.setUnit(dto.getUnit());
        entity.setMinValue(dto.getMinValue());
        entity.setMaxValue(dto.getMaxValue());
        entity.setIconName(dto.getIconName());
        return SensorTypeDto.from(sensorTypeRepository.save(entity));
    }

    public SensorType findById(Long id) {
        return sensorTypeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Sensor type not found with id: " + id));
    }
}
