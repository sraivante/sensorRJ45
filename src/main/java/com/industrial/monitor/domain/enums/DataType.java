package com.industrial.monitor.domain.enums;

public enum DataType {
    INT16(1),
    UINT16(1),
    INT32(2),
    FLOAT(2);

    private final int registerCount;

    DataType(int registerCount) {
        this.registerCount = registerCount;
    }

    public int getRegisterCount() {
        return registerCount;
    }
}
