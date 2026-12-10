package com.kumbhsupport.common;

import jakarta.persistence.AttributeConverter;
import jakarta.persistence.Converter;

/**
 * Maps Java Boolean values to Oracle NUMBER(1) (1 = true, 0 = false)
 * so schema validation works uniformly across Oracle 26ai and H2.
 */
@Converter
public class BooleanNumberConverter implements AttributeConverter<Boolean, Integer> {

    @Override
    public Integer convertToDatabaseColumn(Boolean attribute) {
        return Boolean.TRUE.equals(attribute) ? 1 : 0;
    }

    @Override
    public Boolean convertToEntityAttribute(Integer dbData) {
        return dbData != null && dbData == 1;
    }
}
