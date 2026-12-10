package com.kumbhsupport.admin;

import com.kumbhsupport.accommodation.AccommodationEntity;
import com.kumbhsupport.accommodation.AccommodationRepository;
import com.kumbhsupport.advisory.AdvisoryDto;
import com.kumbhsupport.advisory.AdvisoryEntity;
import com.kumbhsupport.advisory.AdvisoryRepository;
import com.kumbhsupport.auth.Role;
import com.kumbhsupport.auth.UserEntity;
import com.kumbhsupport.auth.UserRepository;
import com.kumbhsupport.common.ConflictException;
import com.kumbhsupport.common.ResourceNotFoundException;
import com.kumbhsupport.ghat.GhatDto;
import com.kumbhsupport.ghat.GhatRepository;
import com.kumbhsupport.ghat.GhatService;
import com.kumbhsupport.medical.LostFoundRepository;
import com.kumbhsupport.medical.MedicalCampEntity;
import com.kumbhsupport.medical.MedicalCampRepository;
import com.kumbhsupport.medical.SosRequestRepository;
import com.kumbhsupport.pilgrim.PilgrimPassRepository;
import com.kumbhsupport.transport.ParkingZoneEntity;
import com.kumbhsupport.transport.ParkingZoneRepository;
import org.springframework.data.domain.Sort;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class AdminDashboardService {

    private final GhatRepository ghatRepository;
    private final GhatService ghatService;
    private final AdvisoryRepository advisoryRepository;
    private final PilgrimPassRepository passRepository;
    private final SosRequestRepository sosRepository;
    private final LostFoundRepository lostFoundRepository;
    private final MedicalCampRepository medicalCampRepository;
    private final ParkingZoneRepository parkingRepository;
    private final AccommodationRepository accommodationRepository;
    private final UserRepository userRepository;
    private final AuditLogRepository auditLogRepository;
    private final PasswordEncoder passwordEncoder;

    public AdminDashboardService(
            GhatRepository ghatRepository,
            GhatService ghatService,
            AdvisoryRepository advisoryRepository,
            PilgrimPassRepository passRepository,
            SosRequestRepository sosRepository,
            LostFoundRepository lostFoundRepository,
            MedicalCampRepository medicalCampRepository,
            ParkingZoneRepository parkingRepository,
            AccommodationRepository accommodationRepository,
            UserRepository userRepository,
            AuditLogRepository auditLogRepository,
            PasswordEncoder passwordEncoder
    ) {
        this.ghatRepository = ghatRepository;
        this.ghatService = ghatService;
        this.advisoryRepository = advisoryRepository;
        this.passRepository = passRepository;
        this.sosRepository = sosRepository;
        this.lostFoundRepository = lostFoundRepository;
        this.medicalCampRepository = medicalCampRepository;
        this.parkingRepository = parkingRepository;
        this.accommodationRepository = accommodationRepository;
        this.userRepository = userRepository;
        this.auditLogRepository = auditLogRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Transactional(readOnly = true)
    public AdminDtos.CommandSummaryDto getCommandSummary() {
        var ghats = ghatRepository.findAll();
        long totalGhats = ghats.size();
        long openGhats = ghats.stream().filter(g -> Boolean.TRUE.equals(g.getOpen())).count();
        long highCrowdGhats = ghats.stream()
                .filter(g -> "HIGH".equalsIgnoreCase(g.getCrowdLevel()) || "CRITICAL".equalsIgnoreCase(g.getCrowdLevel()))
                .count();

        var advisories = advisoryRepository.findAllByOrderByPublishedAtDesc();
        long activeAdvisories = advisories.stream().filter(a -> Boolean.TRUE.equals(a.getActive())).count();

        var passes = passRepository.findAll();
        long totalPasses = passes.size();
        long verifiedPasses = passes.stream().filter(p -> "VERIFIED".equalsIgnoreCase(p.getStatus())).count();

        var sosList = sosRepository.findAll();
        long openSos = sosList.stream().filter(s -> "OPEN".equalsIgnoreCase(s.getStatus())).count();
        long dispatchedSos = sosList.stream().filter(s -> "DISPATCHED".equalsIgnoreCase(s.getStatus())).count();

        long openLostFound = lostFoundRepository.findAll().stream()
                .filter(l -> "OPEN".equalsIgnoreCase(l.getStatus()) || "MATCHED".equalsIgnoreCase(l.getStatus()))
                .count();

        var camps = medicalCampRepository.findAll();
        long totalBeds = camps.stream().mapToLong(MedicalCampEntity::getTotalBeds).sum();
        long availableBeds = camps.stream().filter(c -> Boolean.TRUE.equals(c.getOpen()))
                .mapToLong(MedicalCampEntity::getAvailableBeds).sum();
        long availableAmbulances = camps.stream().filter(c -> Boolean.TRUE.equals(c.getOpen()))
                .mapToLong(MedicalCampEntity::getAmbulancesAvailable).sum();

        long availableParkingSlots = parkingRepository.findAll().stream()
                .filter(p -> Boolean.TRUE.equals(p.getOpen()))
                .mapToLong(ParkingZoneEntity::getAvailableSlots).sum();

        long availableStaySpots = accommodationRepository.findAll().stream()
                .filter(a -> Boolean.TRUE.equals(a.getOpen()))
                .mapToLong(AccommodationEntity::getAvailableSpots).sum();

        var logs = auditLogRepository.findTop30ByOrderByCreatedAtDescIdDesc().stream()
                .map(AdminDtos.AuditLogDto::fromEntity)
                .toList();

        return new AdminDtos.CommandSummaryDto(
                totalGhats, openGhats, highCrowdGhats,
                activeAdvisories,
                totalPasses, verifiedPasses,
                openSos, dispatchedSos,
                openLostFound,
                totalBeds, availableBeds, availableAmbulances,
                availableParkingSlots, availableStaySpots,
                logs,
                advisories.stream().limit(5).map(AdvisoryDto::fromEntity).toList()
        );
    }

    @Transactional
    public GhatDto updateGhatStatus(
            UserEntity actor,
            String ghatCode,
            AdminDtos.UpdateGhatStatusRequest req
    ) {
        GhatDto updated = ghatService.updateCrowdAndOpenStatus(ghatCode, req.crowdLevel(), req.open());
        recordAudit(actor, "GHAT_CROWD_UPDATED", updated.code(),
                "Crowd=" + updated.crowdLevel() + ", Open=" + updated.open());
        return updated;
    }

    @Transactional(readOnly = true)
    public List<AdvisoryDto> listAllAdvisories() {
        return advisoryRepository.findAllByOrderByPublishedAtDesc().stream()
                .map(AdvisoryDto::fromEntity)
                .toList();
    }

    @Transactional
    public AdvisoryDto publishAdvisory(UserEntity actor, AdminDtos.CreateAdvisoryRequest req) {
        String titleEn = req.titleEn().trim();
        String messageEn = req.messageEn().trim();

        AdvisoryEntity entity = new AdvisoryEntity();
        entity.setCity(req.city().trim().toUpperCase());
        entity.setSeverity(req.severity().trim().toUpperCase());
        entity.setCategory(req.category().trim().toUpperCase());
        entity.setTitleEn(titleEn);
        entity.setTitleMr(isBlank(req.titleMr()) ? titleEn : req.titleMr().trim());
        entity.setTitleHi(isBlank(req.titleHi()) ? titleEn : req.titleHi().trim());
        entity.setMessageEn(messageEn);
        entity.setMessageMr(isBlank(req.messageMr()) ? messageEn : req.messageMr().trim());
        entity.setMessageHi(isBlank(req.messageHi()) ? messageEn : req.messageHi().trim());
        entity.setActive(true);
        entity.setPublishedAt(LocalDateTime.now());

        AdvisoryEntity saved = advisoryRepository.save(entity);
        recordAudit(actor, "ADVISORY_PUBLISHED", String.valueOf(saved.getId()),
                saved.getSeverity() + " [" + saved.getCity() + "] " + saved.getTitleEn());
        return AdvisoryDto.fromEntity(saved);
    }

    @Transactional
    public AdvisoryDto toggleAdvisory(UserEntity actor, Long id) {
        AdvisoryEntity entity = advisoryRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Advisory not found: " + id));
        entity.setActive(!Boolean.TRUE.equals(entity.getActive()));
        AdvisoryEntity saved = advisoryRepository.save(entity);
        recordAudit(actor, "ADVISORY_TOGGLED", String.valueOf(saved.getId()),
                "Active=" + saved.getActive() + " (" + saved.getTitleEn() + ")");
        return AdvisoryDto.fromEntity(saved);
    }

    @Transactional(readOnly = true)
    public List<AdminDtos.AdminUserDto> listUsers() {
        return userRepository.findAll(Sort.by(Sort.Direction.ASC, "role", "fullName")).stream()
                .map(AdminDtos.AdminUserDto::fromEntity)
                .toList();
    }

    @Transactional
    public AdminDtos.AdminUserDto createStaffAccount(UserEntity actor, AdminDtos.CreateStaffRequest req) {
        if (req.role() == Role.PILGRIM) {
            throw new IllegalArgumentException("Use public registration for PILGRIM accounts");
        }
        String mobile = req.mobileNumber().trim();
        String email = req.email().trim().toLowerCase();
        if (userRepository.existsByMobileNumber(mobile)) {
            throw new ConflictException("Mobile number already registered");
        }
        if (userRepository.existsByEmailIgnoreCase(email)) {
            throw new ConflictException("Email already registered");
        }

        UserEntity user = new UserEntity();
        user.setFullName(req.fullName().trim());
        user.setMobileNumber(mobile);
        user.setEmail(email);
        user.setPasswordHash(passwordEncoder.encode(req.password()));
        user.setRole(req.role());
        user.setCityAssigned(req.cityAssigned().trim().toUpperCase());
        user.setActive(true);
        user.setCreatedAt(LocalDateTime.now());

        UserEntity saved = userRepository.save(user);
        recordAudit(actor, "STAFF_CREATED", saved.getEmail(),
                saved.getRole() + " assigned to " + saved.getCityAssigned());
        return AdminDtos.AdminUserDto.fromEntity(saved);
    }

    @Transactional
    public AdminDtos.AdminUserDto updateUserActive(
            UserEntity actor,
            Long userId,
            AdminDtos.UpdateUserActiveRequest req
    ) {
        if (actor.getId().equals(userId) && Boolean.FALSE.equals(req.active())) {
            throw new IllegalArgumentException("You cannot deactivate your own admin account");
        }
        UserEntity user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found: " + userId));
        user.setActive(req.active());
        UserEntity saved = userRepository.save(user);
        recordAudit(actor, "USER_STATUS_CHANGED", saved.getMobileNumber(),
                "Active=" + saved.getActive() + " (" + saved.getRole() + ")");
        return AdminDtos.AdminUserDto.fromEntity(saved);
    }

    private void recordAudit(UserEntity actor, String actionType, String targetRef, String details) {
        AuditLogEntity log = new AuditLogEntity();
        log.setActorUserId(actor.getId());
        log.setActorName(actor.getFullName());
        log.setActorRole(actor.getRole().name());
        log.setActionType(actionType);
        log.setTargetRef(targetRef);
        log.setDetails(details);
        log.setCreatedAt(LocalDateTime.now());
        auditLogRepository.save(log);
    }

    private static boolean isBlank(String val) {
        return val == null || val.isBlank();
    }
}
