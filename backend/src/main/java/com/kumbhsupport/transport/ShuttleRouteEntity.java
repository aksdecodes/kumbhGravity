package com.kumbhsupport.transport;

import com.kumbhsupport.common.BooleanNumberConverter;
import jakarta.persistence.*;

@Entity
@Table(name = "KS_SHUTTLE_ROUTES")
public class ShuttleRouteEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 40)
    private String code;

    @Column(nullable = false, length = 30)
    private String city;

    @Column(name = "ROUTE_NAME_EN", nullable = false, length = 150)
    private String routeNameEn;

    @Column(name = "ROUTE_NAME_MR", nullable = false, length = 150)
    private String routeNameMr;

    @Column(name = "ROUTE_NAME_HI", nullable = false, length = 150)
    private String routeNameHi;

    @Column(name = "ORIGIN_HUB", nullable = false, length = 120)
    private String originHub;

    @Column(name = "DESTINATION_GHAT", nullable = false, length = 120)
    private String destinationGhat;

    @Column(name = "FREQUENCY_MINS", nullable = false)
    private Integer frequencyMins;

    @Column(name = "OPERATING_HOURS", nullable = false, length = 60)
    private String operatingHours;

    @Convert(converter = BooleanNumberConverter.class)
    @Column(name = "IS_FREE", nullable = false)
    private Boolean free;

    @Column(name = "FARE_INR", nullable = false)
    private Integer fareInr;

    @Convert(converter = BooleanNumberConverter.class)
    @Column(name = "IS_ACTIVE", nullable = false)
    private Boolean active;

    public Long getId() { return id; }
    public String getCode() { return code; }
    public String getCity() { return city; }
    public String getRouteNameEn() { return routeNameEn; }
    public String getRouteNameMr() { return routeNameMr; }
    public String getRouteNameHi() { return routeNameHi; }
    public String getOriginHub() { return originHub; }
    public String getDestinationGhat() { return destinationGhat; }
    public Integer getFrequencyMins() { return frequencyMins; }
    public void setFrequencyMins(Integer frequencyMins) { this.frequencyMins = frequencyMins; }
    public String getOperatingHours() { return operatingHours; }
    public Boolean getFree() { return free; }
    public Integer getFareInr() { return fareInr; }
    public Boolean getActive() { return active; }
    public void setActive(Boolean active) { this.active = active; }
}
