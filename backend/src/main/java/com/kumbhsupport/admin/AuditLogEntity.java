package com.kumbhsupport.admin;

import jakarta.persistence.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "KS_AUDIT_LOGS")
public class AuditLogEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "ACTOR_USER_ID")
    private Long actorUserId;

    @Column(name = "ACTOR_NAME", nullable = false, length = 150)
    private String actorName;

    @Column(name = "ACTOR_ROLE", nullable = false, length = 30)
    private String actorRole;

    @Column(name = "ACTION_TYPE", nullable = false, length = 60)
    private String actionType;

    @Column(name = "TARGET_REF", length = 80)
    private String targetRef;

    @Column(nullable = false, length = 500)
    private String details;

    @Column(name = "CREATED_AT", nullable = false)
    private LocalDateTime createdAt;

    public Long getId() { return id; }
    public Long getActorUserId() { return actorUserId; }
    public void setActorUserId(Long actorUserId) { this.actorUserId = actorUserId; }
    public String getActorName() { return actorName; }
    public void setActorName(String actorName) { this.actorName = actorName; }
    public String getActorRole() { return actorRole; }
    public void setActorRole(String actorRole) { this.actorRole = actorRole; }
    public String getActionType() { return actionType; }
    public void setActionType(String actionType) { this.actionType = actionType; }
    public String getTargetRef() { return targetRef; }
    public void setTargetRef(String targetRef) { this.targetRef = targetRef; }
    public String getDetails() { return details; }
    public void setDetails(String details) { this.details = details; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
