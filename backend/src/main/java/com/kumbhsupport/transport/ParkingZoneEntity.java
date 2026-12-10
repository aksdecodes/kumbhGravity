package com.kumbhsupport.transport;

import com.kumbhsupport.common.BooleanNumberConverter;
import jakarta.persistence.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "KS_PARKING_ZONES")
public class ParkingZoneEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 40)
    private String code;

    @Column(nullable = false, length = 30)
    private String city;

    @Column(name = "SECTOR_NAME", nullable = false, length = 80)
    private String sectorName;

    @Column(name = "VEHICLE_TYPE", nullable = false, length = 30)
    private String vehicleType;

    @Column(name = "NAME_EN", nullable = false, length = 150)
    private String nameEn;

    @Column(name = "NAME_MR", nullable = false, length = 150)
    private String nameMr;

    @Column(name = "NAME_HI", nullable = false, length = 150)
    private String nameHi;

    @Column(name = "APPROACH_HIGHWAY", nullable = false, length = 120)
    private String approachHighway;

    @Column(name = "TOTAL_SLOTS", nullable = false)
    private Integer totalSlots;

    @Column(name = "AVAILABLE_SLOTS", nullable = false)
    private Integer availableSlots;

    @Convert(converter = BooleanNumberConverter.class)
    @Column(name = "SHUTTLE_AVAILABLE", nullable = false)
    private Boolean shuttleAvailable;

    @Convert(converter = BooleanNumberConverter.class)
    @Column(name = "IS_OPEN", nullable = false)
    private Boolean open;

    @Column(name = "UPDATED_AT", nullable = false)
    private LocalDateTime updatedAt;

    public Long getId() { return id; }
    public String getCode() { return code; }
    public String getCity() { return city; }
    public String getSectorName() { return sectorName; }
    public String getVehicleType() { return vehicleType; }
    public String getNameEn() { return nameEn; }
    public String getNameMr() { return nameMr; }
    public String getNameHi() { return nameHi; }
    public String getApproachHighway() { return approachHighway; }
    public Integer getTotalSlots() { return totalSlots; }
    public Integer getAvailableSlots() { return availableSlots; }
    public void setAvailableSlots(Integer availableSlots) { this.availableSlots = availableSlots; }
    public Boolean getShuttleAvailable() { return shuttleAvailable; }
    public Boolean getOpen() { return open; }
    public void setOpen(Boolean open) { this.open = open; }
    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }
}
