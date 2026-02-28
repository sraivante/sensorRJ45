package com.industrial.monitor.service;

import com.ghgande.j2mod.modbus.ModbusException;
import com.ghgande.j2mod.modbus.facade.ModbusTCPMaster;
import com.ghgande.j2mod.modbus.procimg.Register;
import com.industrial.monitor.config.ModbusConfig;
import com.industrial.monitor.exception.ModbusConnectionException;
import jakarta.annotation.PreDestroy;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

@Service
@Slf4j
public class ModbusConnectionManager {

    private final ModbusConfig config;
    private ModbusTCPMaster master;
    private volatile boolean connected = false;

    public ModbusConnectionManager(ModbusConfig config) {
        this.config = config;
    }

    public synchronized void connect() {
        if (connected) return;
        try {
            master = new ModbusTCPMaster(config.getHost(), config.getPort());
            master.setTimeout(config.getConnectionTimeoutMs());
            master.connect();
            connected = true;
            log.info("Connected to Modbus device at {}:{}", config.getHost(), config.getPort());
        } catch (Exception e) {
            connected = false;
            log.error("Failed to connect to Modbus device at {}:{} - {}",
                    config.getHost(), config.getPort(), e.getMessage());
            throw new ModbusConnectionException("Cannot connect to Modbus device", e);
        }
    }

    public synchronized void disconnect() {
        if (master != null) {
            master.disconnect();
            connected = false;
            log.info("Disconnected from Modbus device");
        }
    }

    public Register[] readHoldingRegisters(int unitId, int ref, int count) {
        if (!connected) {
            connect();
        }
        try {
            return master.readMultipleRegisters(unitId, ref, count);
        } catch (ModbusException e) {
            log.error("Modbus read failed for unit={}, ref={}, count={}: {}", unitId, ref, count, e.getMessage());
            connected = false;
            throw new ModbusConnectionException("Read registers failed", e);
        }
    }

    public boolean isConnected() {
        return connected;
    }

    @PreDestroy
    public void cleanup() {
        disconnect();
    }
}
