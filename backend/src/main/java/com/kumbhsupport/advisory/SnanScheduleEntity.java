package com.kumbhsupport.advisory;

import com.kumbhsupport.common.BooleanNumberConverter;
import jakarta.persistence.*;

import java.time.LocalDate;

@Entity
@Table(name = "KS_SNAN_SCHEDULES")
public class SnanScheduleEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 40)
    private String code;

    @Column(nullable = false, length = 30)
    private String city;

    @Column(name = "SNAN_DATE", nullable = false)
    private LocalDate snanDate;

    @Column(name = "START_TIME", nullable = false, length = 20)
    private String startTime;

    @Column(name = "END_TIME", nullable = false, length = 20)
    private String endTime;

    @Convert(converter = BooleanNumberConverter.class)
    @Column(name = "IS_SHAHI_SNAN", nullable = false)
    private Boolean shahiSnan;

    @Column(name = "TITLE_EN", nullable = false, length = 200)
    private String titleEn;

    @Column(name = "TITLE_MR", nullable = false, length = 200)
    private String titleMr;

    @Column(name = "TITLE_HI", nullable = false, length = 200)
    private String titleHi;

    @Column(name = "TITHI_EN", nullable = false, length = 120)
    private String tithiEn;

    @Column(name = "TITHI_MR", nullable = false, length = 120)
    private String tithiMr;

    @Column(name = "TITHI_HI", nullable = false, length = 120)
    private String tithiHi;

    @Column(name = "RITUAL_NOTES_EN", length = 1000)
    private String ritualNotesEn;

    @Column(name = "RITUAL_NOTES_MR", length = 1000)
    private String ritualNotesMr;

    @Column(name = "RITUAL_NOTES_HI", length = 1000)
    private String ritualNotesHi;

    @Column(name = "PRIMARY_GHAT", nullable = false, length = 150)
    private String primaryGhat;

    public Long getId() { return id; }
    public String getCode() { return code; }
    public String getCity() { return city; }
    public LocalDate getSnanDate() { return snanDate; }
    public String getStartTime() { return startTime; }
    public String getEndTime() { return endTime; }
    public Boolean getShahiSnan() { return shahiSnan; }
    public String getTitleEn() { return titleEn; }
    public String getTitleMr() { return titleMr; }
    public String getTitleHi() { return titleHi; }
    public String getTithiEn() { return tithiEn; }
    public String getTithiMr() { return tithiMr; }
    public String getTithiHi() { return tithiHi; }
    public String getRitualNotesEn() { return ritualNotesEn; }
    public String getRitualNotesMr() { return ritualNotesMr; }
    public String getRitualNotesHi() { return ritualNotesHi; }
    public String getPrimaryGhat() { return primaryGhat; }
}
