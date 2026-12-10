package com.kumbhsupport.advisory;

import com.kumbhsupport.common.LocalizedText;

import java.time.LocalDateTime;

public record AdvisoryDto(
        Long id,
        String city,
        String severity,
        String category,
        LocalizedText title,
        LocalizedText message,
        boolean active,
        LocalDateTime publishedAt
) {
    public static AdvisoryDto fromEntity(AdvisoryEntity e) {
        return new AdvisoryDto(
                e.getId(),
                e.getCity(),
                e.getSeverity(),
                e.getCategory(),
                new LocalizedText(e.getTitleEn(), e.getTitleMr(), e.getTitleHi()),
                new LocalizedText(e.getMessageEn(), e.getMessageMr(), e.getMessageHi()),
                Boolean.TRUE.equals(e.getActive()),
                e.getPublishedAt()
        );
    }
}
