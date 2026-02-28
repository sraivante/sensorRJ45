package com.industrial.monitor.service;

import com.industrial.monitor.domain.entity.Sensor;
import com.industrial.monitor.domain.entity.SensorType;
import com.industrial.monitor.domain.enums.SensorStatus;
import com.industrial.monitor.dto.SensorConfigRequest;
import com.industrial.monitor.dto.SensorDto;
import com.industrial.monitor.exception.SensorNotFoundException;
import com.industrial.monitor.repository.SensorRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class SensorService {

    private final SensorRepository sensorRepository;
    private final SensorTypeService sensorTypeService;

    public List<SensorDto> getAllSensors() {
        return sensorRepository.findAll().stream()
                .map(SensorDto::from)
                .toList();
    }

    public SensorDto getSensorById(Long id) {
        return SensorDto.from(findById(id));
    }

    @Transactional
    public SensorDto createSensor(SensorConfigRequest request) {
        SensorType sensorType = sensorTypeService.findById(request.getSensorTypeId());

        Sensor sensor = new Sensor();
        sensor.setName(request.getName());
        sensor.setSensorType(sensorType);
        sensor.setModbusUnitId(request.getModbusUnitId());
        sensor.setModbusRegisterAddress(request.getModbusRegisterAddress());
        sensor.setModbusRegisterCount(request.getDataType().getRegisterCount());
        sensor.setDataType(request.getDataType());
        sensor.setScaleFactor(request.getScaleFactor());
        sensor.setOffsetValue(request.getOffsetValue());
        sensor.setLocation(request.getLocation());
        sensor.setStatus(SensorStatus.ACTIVE);

        return SensorDto.from(sensorRepository.save(sensor));
    }

    @Transactional
    public SensorDto updateSensor(Long id, SensorConfigRequest request) {
        Sensor sensor = findById(id);
        SensorType sensorType = sensorTypeService.findById(request.getSensorTypeId());

        sensor.setName(request.getName());
        sensor.setSensorType(sensorType);
        sensor.setModbusUnitId(request.getModbusUnitId());
        sensor.setModbusRegisterAddress(request.getModbusRegisterAddress());
        sensor.setModbusRegisterCount(request.getDataType().getRegisterCount());
        sensor.setDataType(request.getDataType());
        sensor.setScaleFactor(request.getScaleFactor());
        sensor.setOffsetValue(request.getOffsetValue());
        sensor.setLocation(request.getLocation());

        return SensorDto.from(sensorRepository.save(sensor));
    }

    @Transactional
    public void deleteSensor(Long id) {
        if (!sensorRepository.existsById(id)) {
            throw new SensorNotFoundException(id);
        }
        sensorRepository.deleteById(id);
    }

    @Transactional
    public SensorDto updateStatus(Long id, SensorStatus status) {
        Sensor sensor = findById(id);
        sensor.setStatus(status);
        return SensorDto.from(sensorRepository.save(sensor));
    }

    public Sensor findById(Long id) {
        return sensorRepository.findById(id)
                .orElseThrow(() -> new SensorNotFoundException(id));
    }
}
