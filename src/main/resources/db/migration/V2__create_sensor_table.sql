CREATE TABLE sensor (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    sensor_type_id BIGINT NOT NULL,
    modbus_unit_id INT NOT NULL,
    modbus_register_address INT NOT NULL,
    modbus_register_count INT NOT NULL,
    data_type VARCHAR(20) NOT NULL,
    scale_factor DOUBLE DEFAULT 1.0,
    offset_value DOUBLE DEFAULT 0.0,
    status VARCHAR(20) NOT NULL DEFAULT 'ACTIVE',
    location VARCHAR(255),
    created_at DATETIME NOT NULL,
    updated_at DATETIME NOT NULL,
    FOREIGN KEY (sensor_type_id) REFERENCES sensor_type(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
