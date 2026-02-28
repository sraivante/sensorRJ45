package com.industrial.monitor.exception;

public class SensorNotFoundException extends RuntimeException {
    public SensorNotFoundException(Long id) {
        super("Sensor not found with id: " + id);
    }

    public SensorNotFoundException(String message) {
        super(message);
    }
}
