package com.kumbhsupport.pilgrim;

import com.kumbhsupport.auth.UserEntity;
import jakarta.persistence.*;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "KS_PILGRIM_PASSES")
public class PilgrimPassEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "PASS_CODE", nullable = false, unique = true, length = 40)
    private String passCode;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "USER_ID", nullable = false)
    private UserEntity user;

    @Column(name = "TARGET_CITY", nullable = false, length = 30)
    private String targetCity;

    @Column(name = "VISIT_DATE", nullable = false)
    private LocalDate visitDate;

    @Column(name = "PREFERRED_GHAT_CODE", length = 40)
    private String preferredGhatCode;

    @Column(name = "ARRIVAL_MODE", nullable = false, length = 30)
    private String arrivalMode;

    @Column(name = "VEHICLE_NUMBER", length = 30)
    private String vehicleNumber;

    @Column(name = "EMERGENCY_CONTACT_NAME", nullable = false, length = 120)
    private String emergencyContactName;

    @Column(name = "EMERGENCY_CONTACT_PHONE", nullable = false, length = 20)
    private String emergencyContactPhone;

    @Column(name = "GROUP_SIZE", nullable = false)
    private Integer groupSize;

    @Column(nullable = false, length = 20)
    private String status;

    @Column(name = "CREATED_AT", nullable = false)
    private LocalDateTime createdAt;

    @OneToMany(mappedBy = "pass", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<PassMemberEntity> members = new ArrayList<>();

    public void addMember(PassMemberEntity member) {
        member.setPass(this);
        this.members.add(member);
    }

    public Long getId() { return id; }
    public String getPassCode() { return passCode; }
    public void setPassCode(String passCode) { this.passCode = passCode; }
    public UserEntity getUser() { return user; }
    public void setUser(UserEntity user) { this.user = user; }
    public String getTargetCity() { return targetCity; }
    public void setTargetCity(String targetCity) { this.targetCity = targetCity; }
    public LocalDate getVisitDate() { return visitDate; }
    public void setVisitDate(LocalDate visitDate) { this.visitDate = visitDate; }
    public String getPreferredGhatCode() { return preferredGhatCode; }
    public void setPreferredGhatCode(String preferredGhatCode) { this.preferredGhatCode = preferredGhatCode; }
    public String getArrivalMode() { return arrivalMode; }
    public void setArrivalMode(String arrivalMode) { this.arrivalMode = arrivalMode; }
    public String getVehicleNumber() { return vehicleNumber; }
    public void setVehicleNumber(String vehicleNumber) { this.vehicleNumber = vehicleNumber; }
    public String getEmergencyContactName() { return emergencyContactName; }
    public void setEmergencyContactName(String emergencyContactName) { this.emergencyContactName = emergencyContactName; }
    public String getEmergencyContactPhone() { return emergencyContactPhone; }
    public void setEmergencyContactPhone(String emergencyContactPhone) { this.emergencyContactPhone = emergencyContactPhone; }
    public Integer getGroupSize() { return groupSize; }
    public void setGroupSize(Integer groupSize) { this.groupSize = groupSize; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
    public List<PassMemberEntity> getMembers() { return members; }
}
