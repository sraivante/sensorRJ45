package com.industrial.monitor.exception;

public class ModbusConnectionException extends RuntimeException {
    public ModbusConnectionException(String message) {
        super(message);
    }

    public ModbusConnectionException(String message, Throwable cause) {
        super(message, cause);
    }
}
