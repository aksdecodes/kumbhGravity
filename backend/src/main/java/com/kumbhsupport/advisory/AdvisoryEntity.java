package com.kumbhsupport.advisory;

import com.kumbhsupport.common.BooleanNumberConverter;
import jakarta.persistence.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "KS_ADVISORIES")
public class AdvisoryEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 30)
    private String city;

    @Column(nullable = false, length = 20)
    private String severity;

    @Column(nullable = false, length = 40)
    private String category;

    @Column(name = "TITLE_EN", nullable = false, length = 200)
    private String titleEn;

    @Column(name = "TITLE_MR", nullable = false, length = 200)
    private String titleMr;

    @Column(name = "TITLE_HI", nullable = false, length = 200)
    private String titleHi;

    @Column(name = "MESSAGE_EN", nullable = false, length = 1000)
    private String messageEn;

    @Column(name = "MESSAGE_MR", nullable = false, length = 1000)
    private String messageMr;

    @Column(name = "MESSAGE_HI", nullable = false, length = 1000)
    private String messageHi;

    @Convert(converter = BooleanNumberConverter.class)
    @Column(name = "IS_ACTIVE", nullable = false)
    private Boolean active;

    @Column(name = "PUBLISHED_AT", nullable = false)
    private LocalDateTime publishedAt;

    public Long getId() { return id; }
    public String getCity() { return city; }
    public void setCity(String city) { this.city = city; }
    public String getSeverity() { return severity; }
    public void setSeverity(String severity) { this.severity = severity; }
    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }
    public String getTitleEn() { return titleEn; }
    public void setTitleEn(String titleEn) { this.titleEn = titleEn; }
    public String getTitleMr() { return titleMr; }
    public void setTitleMr(String titleMr) { this.titleMr = titleMr; }
    public String getTitleHi() { return titleHi; }
    public void setTitleHi(String titleHi) { this.titleHi = titleHi; }
    public String getMessageEn() { return messageEn; }
    public void setMessageEn(String messageEn) { this.messageEn = messageEn; }
    public String getMessageMr() { return messageMr; }
    public void setMessageMr(String messageMr) { this.messageMr = messageMr; }
    public String getMessageHi() { return messageHi; }
    public void setMessageHi(String messageHi) { this.messageHi = messageHi; }
    public Boolean getActive() { return active; }
    public void setActive(Boolean active) { this.active = active; }
    public LocalDateTime getPublishedAt() { return publishedAt; }
    public void setPublishedAt(LocalDateTime publishedAt) { this.publishedAt = publishedAt; }
}
