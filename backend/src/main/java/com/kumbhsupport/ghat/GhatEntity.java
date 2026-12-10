package com.kumbhsupport.ghat;

import com.kumbhsupport.common.BooleanNumberConverter;
import jakarta.persistence.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "KS_GHATS")
public class GhatEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 40)
    private String code;

    @Column(nullable = false, length = 30)
    private String city;

    @Column(name = "ZONE_NAME", nullable = false, length = 80)
    private String zoneName;

    @Column(name = "NAME_EN", nullable = false, length = 150)
    private String nameEn;

    @Column(name = "NAME_MR", nullable = false, length = 150)
    private String nameMr;

    @Column(name = "NAME_HI", nullable = false, length = 150)
    private String nameHi;

    @Column(name = "DESCRIPTION_EN", nullable = false, length = 1000)
    private String descriptionEn;

    @Column(name = "DESCRIPTION_MR", nullable = false, length = 1000)
    private String descriptionMr;

    @Column(name = "DESCRIPTION_HI", nullable = false, length = 1000)
    private String descriptionHi;

    @Column(nullable = false)
    private Integer capacity;

    @Column(name = "CROWD_LEVEL", nullable = false, length = 20)
    private String crowdLevel;

    @Convert(converter = BooleanNumberConverter.class)
    @Column(name = "IS_OPEN", nullable = false)
    private Boolean open;

    @Convert(converter = BooleanNumberConverter.class)
    @Column(name = "HAS_CHANGING_ROOMS", nullable = false)
    private Boolean hasChangingRooms;

    @Convert(converter = BooleanNumberConverter.class)
    @Column(name = "HAS_DRINKING_WATER", nullable = false)
    private Boolean hasDrinkingWater;

    @Convert(converter = BooleanNumberConverter.class)
    @Column(name = "HAS_MEDICAL_POST", nullable = false)
    private Boolean hasMedicalPost;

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
    public String getNameEn() { return nameEn; }
    public String getNameMr() { return nameMr; }
    public String getNameHi() { return nameHi; }
    public String getDescriptionEn() { return descriptionEn; }
    public String getDescriptionMr() { return descriptionMr; }
    public String getDescriptionHi() { return descriptionHi; }
    public Integer getCapacity() { return capacity; }
    public String getCrowdLevel() { return crowdLevel; }
    public void setCrowdLevel(String crowdLevel) { this.crowdLevel = crowdLevel; }
    public Boolean getOpen() { return open; }
    public void setOpen(Boolean open) { this.open = open; }
    public Boolean getHasChangingRooms() { return hasChangingRooms; }
    public Boolean getHasDrinkingWater() { return hasDrinkingWater; }
    public Boolean getHasMedicalPost() { return hasMedicalPost; }
    public BigDecimal getLatitude() { return latitude; }
    public BigDecimal getLongitude() { return longitude; }
    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }
}
