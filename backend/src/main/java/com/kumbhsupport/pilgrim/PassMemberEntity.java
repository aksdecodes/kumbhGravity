package com.kumbhsupport.pilgrim;

import jakarta.persistence.*;

@Entity
@Table(name = "KS_PASS_MEMBERS")
public class PassMemberEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "PASS_ID", nullable = false)
    private PilgrimPassEntity pass;

    @Column(name = "FULL_NAME", nullable = false, length = 150)
    private String fullName;

    @Column(nullable = false)
    private Integer age;

    @Column(nullable = false, length = 20)
    private String gender;

    @Column(name = "ID_PROOF_LAST4", length = 10)
    private String idProofLast4;

    public Long getId() { return id; }
    public PilgrimPassEntity getPass() { return pass; }
    public void setPass(PilgrimPassEntity pass) { this.pass = pass; }
    public String getFullName() { return fullName; }
    public void setFullName(String fullName) { this.fullName = fullName; }
    public Integer getAge() { return age; }
    public void setAge(Integer age) { this.age = age; }
    public String getGender() { return gender; }
    public void setGender(String gender) { this.gender = gender; }
    public String getIdProofLast4() { return idProofLast4; }
    public void setIdProofLast4(String idProofLast4) { this.idProofLast4 = idProofLast4; }
}
