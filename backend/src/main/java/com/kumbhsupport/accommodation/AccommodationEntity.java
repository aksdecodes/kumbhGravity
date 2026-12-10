package com.kumbhsupport.accommodation;

import com.kumbhsupport.common.BooleanNumberConverter;
import jakarta.persistence.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "KS_ACCOMMODATIONS")
public class AccommodationEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 40)
    private String code;

    @Column(nullable = false, length = 30)
    private String city;

    @Column(name = "STAY_TYPE", nullable = false, length = 30)
    private String stayType;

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

    @Column(name = "TOTAL_CAPACITY", nullable = false)
    private Integer totalCapacity;

    @Column(name = "AVAILABLE_SPOTS", nullable = false)
    private Integer availableSpots;

    @Column(name = "PRICE_PER_NIGHT_INR", nullable = false)
    private Integer pricePerNightInr;

    @Convert(converter = BooleanNumberConverter.class)
    @Column(name = "IS_VERIFIED", nullable = false)
    private Boolean verified;

    @Convert(converter = BooleanNumberConverter.class)
    @Column(name = "IS_OPEN", nullable = false)
    private Boolean open;

    @Column(name = "CONTACT_PHONE", nullable = false, length = 20)
    private String contactPhone;

    @Convert(converter = BooleanNumberConverter.class)
    @Column(name = "HAS_LOCKERS", nullable = false)
    private Boolean hasLockers;

    @Convert(converter = BooleanNumberConverter.class)
    @Column(name = "HAS_MEALS", nullable = false)
    private Boolean hasMeals;

    @Column(name = "UPDATED_AT", nullable = false)
    private LocalDateTime updatedAt;

    public Long getId() { return id; }
    public String getCode() { return code; }
    public String getCity() { return city; }
    public String getStayType() { return stayType; }
    public String getNameEn() { return nameEn; }
    public String getNameMr() { return nameMr; }
    public String getNameHi() { return nameHi; }
    public String getAddressEn() { return addressEn; }
    public String getAddressMr() { return addressMr; }
    public String getAddressHi() { return addressHi; }
    public Integer getTotalCapacity() { return totalCapacity; }
    public Integer getAvailableSpots() { return availableSpots; }
    public void setAvailableSpots(Integer availableSpots) { this.availableSpots = availableSpots; }
    public Integer getPricePerNightInr() { return pricePerNightInr; }
    public Boolean getVerified() { return verified; }
    public Boolean getOpen() { return open; }
    public void setOpen(Boolean open) { this.open = open; }
    public String getContactPhone() { return contactPhone; }
    public Boolean getHasLockers() { return hasLockers; }
    public Boolean getHasMeals() { return hasMeals; }
    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }
}
