package com.kumbhsupport.pilgrim;

import com.kumbhsupport.auth.UserEntity;
import com.kumbhsupport.common.CodeGenerator;
import com.kumbhsupport.common.ResourceNotFoundException;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class PilgrimPassService {

    private final PilgrimPassRepository passRepository;

    public PilgrimPassService(PilgrimPassRepository passRepository) {
        this.passRepository = passRepository;
    }

    @Transactional
    public PassDtos.PilgrimPassDto createPass(UserEntity user, PassDtos.CreatePassRequest req) {
        String city = req.targetCity().trim().toUpperCase();
        String arrival = (req.arrivalMode() == null || req.arrivalMode().isBlank())
                ? "TRAIN" : req.arrivalMode().trim().toUpperCase();

        PilgrimPassEntity pass = new PilgrimPassEntity();
        pass.setPassCode(CodeGenerator.generateUnique("KMB27", city, passRepository::existsByPassCodeIgnoreCase));
        pass.setUser(user);
        pass.setTargetCity(city);
        pass.setVisitDate(req.visitDate());
        pass.setPreferredGhatCode(blankToNull(req.preferredGhatCode()));
        pass.setArrivalMode(arrival);
        pass.setVehicleNumber(blankToNull(req.vehicleNumber()));
        pass.setEmergencyContactName(req.emergencyContactName().trim());
        pass.setEmergencyContactPhone(req.emergencyContactPhone().trim());
        pass.setGroupSize(req.members().size());
        pass.setStatus("ACTIVE");
        pass.setCreatedAt(LocalDateTime.now());

        for (PassDtos.MemberRequest mr : req.members()) {
            PassMemberEntity member = new PassMemberEntity();
            member.setFullName(mr.fullName().trim());
            member.setAge(mr.age());
            member.setGender(mr.gender().trim().toUpperCase());
            member.setIdProofLast4(blankToNull(mr.idProofLast4()));
            pass.addMember(member);
        }

        return PassDtos.PilgrimPassDto.fromEntity(passRepository.save(pass));
    }

    @Transactional(readOnly = true)
    public List<PassDtos.PilgrimPassDto> listMyPasses(Long userId) {
        return passRepository.findByUserIdOrderByCreatedAtDesc(userId).stream()
                .map(PassDtos.PilgrimPassDto::fromEntity)
                .toList();
    }

    @Transactional
    public PassDtos.PilgrimPassDto cancelOwnPass(Long userId, String passCode) {
        PilgrimPassEntity pass = passRepository.findByPassCodeIgnoreCase(passCode.trim())
                .orElseThrow(() -> new ResourceNotFoundException("Pass not found: " + passCode));
        if (!pass.getUser().getId().equals(userId)) {
            throw new AccessDeniedException("You can only cancel your own pilgrim pass");
        }
        if ("CANCELLED".equalsIgnoreCase(pass.getStatus())) {
            throw new IllegalArgumentException("Pass is already cancelled");
        }
        pass.setStatus("CANCELLED");
        return PassDtos.PilgrimPassDto.fromEntity(passRepository.save(pass));
    }

    @Transactional(readOnly = true)
    public PassDtos.PilgrimPassDto lookupForVerification(String passCode) {
        PilgrimPassEntity pass = passRepository.findByPassCodeIgnoreCase(passCode.trim())
                .orElseThrow(() -> new ResourceNotFoundException("Pass not found: " + passCode));
        return PassDtos.PilgrimPassDto.fromEntity(pass);
    }

    @Transactional
    public PassDtos.PilgrimPassDto markVerified(String passCode) {
        PilgrimPassEntity pass = passRepository.findByPassCodeIgnoreCase(passCode.trim())
                .orElseThrow(() -> new ResourceNotFoundException("Pass not found: " + passCode));
        if ("CANCELLED".equalsIgnoreCase(pass.getStatus())) {
            throw new IllegalArgumentException("Cannot verify a cancelled pass");
        }
        pass.setStatus("VERIFIED");
        return PassDtos.PilgrimPassDto.fromEntity(passRepository.save(pass));
    }

    private static String blankToNull(String value) {
        return (value == null || value.isBlank()) ? null : value.trim();
    }
}
