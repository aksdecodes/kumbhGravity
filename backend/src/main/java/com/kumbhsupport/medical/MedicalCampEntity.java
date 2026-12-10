package com.kumbhsupport.medical;

import com.kumbhsupport.common.BooleanNumberConverter;
import jakarta.persistence.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "KS_MEDICAL_CAMPS")
public class MedicalCampEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 40)
    private String code;

    @Column(nullable = false, length = 30)
    private String city;

    @Column(name = "ZONE_NAME", nullable = false, length = 80)
    private String zoneName;

    @Column(name = "CAMP_TYPE", nullable = false, length = 30)
    private String campType;

    @Column(name = "NAME_EN", nullable = false, length = 150)
    private String nameEn;

    @Column(name = "NAME_MR", nullable = false, length = 150)
    private String nameMr;

    @Column(name = "NAME_HI", nullable = false, length = 150)
    private String nameHi;

    @Column(name = "ADDRESS_EN", nullable = false, length = 500)
    private String addressEn;

    @Column(name = "ADDRESS_MR", nullable = false, length = 500)
    private String addressMr;

    @Column(name = "ADDRESS_HI", nullable = false, length = 500)
    private String addressHi;

    @Column(name = "TOTAL_BEDS", nullable = false)
    private Integer totalBeds;

    @Column(name = "AVAILABLE_BEDS", nullable = false)
    private Integer availableBeds;

    @Column(name = "AMBULANCES_AVAILABLE", nullable = false)
    private Integer ambulancesAvailable;

    @Convert(converter = BooleanNumberConverter.class)
    @Column(name = "IS_24X7", nullable = false)
    private Boolean is24x7;

    @Convert(converter = BooleanNumberConverter.class)
    @Column(name = "IS_OPEN", nullable = false)
    private Boolean open;

    @Column(name = "CONTACT_PHONE", nullable = false, length = 20)
    private String contactPhone;

    @Column(precision = 10, scale = 6)
    private BigDecimal latitude;

    @Column(precision = 10, scale = 6)
    private BigDecimal longitude;

    @Column(name = "UPDATED_AT", nullable = false)
    private LocalDateTime updatedAt;

    public Long getId() { return id; }
    public String getCode() { return code; }
    public String getCity() { return city; }
    public String getZoneName() { return zoneName; }
    public String getCampType() { return campType; }
    public String getNameEn() { return nameEn; }
    public String getNameMr() { return nameMr; }
    public String getNameHi() { return nameHi; }
    public String getAddressEn() { return addressEn; }
    public String getAddressMr() { return addressMr; }
    public String getAddressHi() { return addressHi; }
    public Integer getTotalBeds() { return totalBeds; }
    public Integer getAvailableBeds() { return availableBeds; }
    public void setAvailableBeds(Integer availableBeds) { this.availableBeds = availableBeds; }
    public Integer getAmbulancesAvailable() { return ambulancesAvailable; }
    public void setAmbulancesAvailable(Integer ambulancesAvailable) { this.ambulancesAvailable = ambulancesAvailable; }
    public Boolean getIs24x7() { return is24x7; }
    public Boolean getOpen() { return open; }
    public void setOpen(Boolean open) { this.open = open; }
    public String getContactPhone() { return contactPhone; }
    public BigDecimal getLatitude() { return latitude; }
    public BigDecimal getLongitude() { return longitude; }
    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }
}
