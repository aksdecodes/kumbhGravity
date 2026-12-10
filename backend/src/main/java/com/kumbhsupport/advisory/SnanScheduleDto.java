package com.kumbhsupport.advisory;

import com.kumbhsupport.common.LocalizedText;

import java.time.LocalDate;

public record SnanScheduleDto(
        Long id,
        String code,
        String city,
        LocalDate snanDate,
        String startTime,
        String endTime,
        boolean shahiSnan,
        LocalizedText title,
        LocalizedText tithi,
        LocalizedText ritualNotes,
        String primaryGhat
) {
    public static SnanScheduleDto fromEntity(SnanScheduleEntity e) {
        return new SnanScheduleDto(
                e.getId(),
                e.getCode(),
                e.getCity(),
                e.getSnanDate(),
                e.getStartTime(),
                e.getEndTime(),
                Boolean.TRUE.equals(e.getShahiSnan()),
                new LocalizedText(e.getTitleEn(), e.getTitleMr(), e.getTitleHi()),
                new LocalizedText(e.getTithiEn(), e.getTithiMr(), e.getTithiHi()),
                new LocalizedText(e.getRitualNotesEn(), e.getRitualNotesMr(), e.getRitualNotesHi()),
                e.getPrimaryGhat()
        );
    }
}
