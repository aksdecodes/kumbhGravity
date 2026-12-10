package com.kumbhsupport;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.flywaydb.core.Flyway;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class KumbhSupportApplicationTests {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Test
    void publicGhatsEndpointReturnsSeededGhats() throws Exception {
        mockMvc.perform(get("/api/v1/public/ghats"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.length()").value(6));

        mockMvc.perform(get("/api/v1/public/ghats").param("city", "TRIMBAKESHWAR"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.length()").value(2));
    }

    @Test
    void publicGhatSummaryAndNotFoundWork() throws Exception {
        mockMvc.perform(get("/api/v1/public/ghats/summary"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.totalGhats").value(6))
                .andExpect(jsonPath("$.data.nashikGhats").value(4))
                .andExpect(jsonPath("$.data.trimbakeshwarGhats").value(2));

        mockMvc.perform(get("/api/v1/public/ghats/UNKNOWN-CODE"))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.success").value(false));
    }

    @Test
    void publicSchedulesAndAdvisoriesReturnSeededData() throws Exception {
        mockMvc.perform(get("/api/v1/public/schedules").param("shahiOnly", "true"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.length()").value(4));

        mockMvc.perform(get("/api/v1/public/advisories"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.length()").value(3));
    }

    @Test
    void pilgrimRegistrationPassLifecycleAndStaffVerificationWork() throws Exception {
        // 1. Unauthenticated access to protected endpoints fails with 401
        mockMvc.perform(get("/api/v1/passes/my"))
                .andExpect(status().isUnauthorized());

        // 2. Register new pilgrim
        String registerBody = """
                {
                  "fullName": "Aarav Joshi",
                  "mobileNumber": "9822011223",
                  "email": "aarav.joshi@example.com",
                  "password": "StrongPass2027"
                }
                """;
        MvcResult regRes = mockMvc.perform(post("/api/v1/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(registerBody))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.data.user.role").value("PILGRIM"))
                .andReturn();

        String pilgrimToken = objectMapper.readTree(regRes.getResponse().getContentAsString())
                .path("data").path("token").asText();

        // 3. Pilgrim can also log in via mobileNumber
        String loginBody = """
                {
                  "identifier": "9822011223",
                  "password": "StrongPass2027"
                }
                """;
        mockMvc.perform(post("/api/v1/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(loginBody))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.user.fullName").value("Aarav Joshi"));

        // 4. Create group pass with 2 members
        String createPassBody = """
                {
                  "targetCity": "NASHIK",
                  "visitDate": "2027-08-02",
                  "preferredGhatCode": "NSK-RAMKUND",
                  "arrivalMode": "TRAIN",
                  "emergencyContactName": "Meera Joshi",
                  "emergencyContactPhone": "9822099887",
                  "members": [
                    { "fullName": "Aarav Joshi", "age": 34, "gender": "MALE", "idProofLast4": "4512" },
                    { "fullName": "Meera Joshi", "age": 31, "gender": "FEMALE", "idProofLast4": "8821" }
                  ]
                }
                """;
        MvcResult passRes = mockMvc.perform(post("/api/v1/passes")
                        .header("Authorization", "Bearer " + pilgrimToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(createPassBody))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.data.groupSize").value(2))
                .andExpect(jsonPath("$.data.status").value("ACTIVE"))
                .andReturn();

        String passCode = objectMapper.readTree(passRes.getResponse().getContentAsString())
                .path("data").path("passCode").asText();

        // 5. Pilgrim cannot verify passes (403 Forbidden)
        mockMvc.perform(patch("/api/v1/passes/verify/" + passCode)
                        .header("Authorization", "Bearer " + pilgrimToken))
                .andExpect(status().isForbidden());

        // 6. Seeded Police staff logs in and verifies pass
        String staffLoginBody = """
                {
                  "identifier": "police.nsk@kumbhsupport.in",
                  "password": "KumbhStaff@2027"
                }
                """;
        MvcResult staffRes = mockMvc.perform(post("/api/v1/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(staffLoginBody))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.user.role").value("STAFF_POLICE"))
                .andReturn();

        JsonNode staffJson = objectMapper.readTree(staffRes.getResponse().getContentAsString());
        String staffToken = staffJson.path("data").path("token").asText();

        mockMvc.perform(patch("/api/v1/passes/verify/" + passCode)
                        .header("Authorization", "Bearer " + staffToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.status").value("VERIFIED"))
                .andExpect(jsonPath("$.data.members.length()").value(2));
    }

    @Test
    void part4MedicalCampsSosAndLostFoundFlowsWork() throws Exception {
        // 1. Public medical camps list
        mockMvc.perform(get("/api/v1/public/medical-camps").param("city", "NASHIK"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.length()").value(4));

        // 2. Anonymous pilgrim submits Emergency SOS & tracks it
        String sosBody = """
                {
                  "reporterName": "Sunita Deshpande",
                  "reporterPhone": "9811223344",
                  "city": "TRIMBAKESHWAR",
                  "locationDetails": "Near Kushavarta East Gate",
                  "ghatCode": "TRM-KUSHAVARTA",
                  "emergencyType": "MEDICAL",
                  "description": "Senior citizen feeling dizzy near bathing queue"
                }
                """;
        MvcResult sosRes = mockMvc.perform(post("/api/v1/public/sos")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(sosBody))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.data.status").value("OPEN"))
                .andReturn();

        String ticketCode = objectMapper.readTree(sosRes.getResponse().getContentAsString())
                .path("data").path("ticketCode").asText();

        mockMvc.perform(get("/api/v1/public/sos/" + ticketCode))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.reporterPhone").value("98******44"));

        // 3. Medical staff logs in, updates medical camp beds, and dispatches SOS
        MvcResult medLogin = mockMvc.perform(post("/api/v1/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "identifier": "medical.trm@kumbhsupport.in",
                                  "password": "KumbhStaff@2027"
                                }
                                """))
                .andExpect(status().isOk())
                .andReturn();
        String medToken = objectMapper.readTree(medLogin.getResponse().getContentAsString())
                .path("data").path("token").asText();

        mockMvc.perform(patch("/api/v1/medical-camps/MED-TRM-KUSHAVARTA/status")
                        .header("Authorization", "Bearer " + medToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "availableBeds": 15,
                                  "ambulancesAvailable": 3,
                                  "open": true
                                }
                                """))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.availableBeds").value(15));

        mockMvc.perform(patch("/api/v1/sos/" + ticketCode)
                        .header("Authorization", "Bearer " + medToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "status": "DISPATCHED",
                                  "assignedUnit": "Ambulance TRM-02",
                                  "resolutionNotes": "Medical team en route"
                                }
                                """))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.status").value("DISPATCHED"));

        // 4. Public Lost & Found submission + masked public search + Police staff resolution
        MvcResult lfRes = mockMvc.perform(post("/api/v1/public/lost-found")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "reportType": "MISSING_PERSON",
                                  "city": "NASHIK",
                                  "lastSeenLocation": "Tapovan Gate 3",
                                  "subjectName": "Mohan Kulkarni",
                                  "age": 68,
                                  "gender": "MALE",
                                  "description": "Wearing beige shirt and glasses",
                                  "reporterName": "Vikram Kulkarni",
                                  "reporterPhone": "9823445566"
                                }
                                """))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.data.status").value("OPEN"))
                .andReturn();

        String caseCode = objectMapper.readTree(lfRes.getResponse().getContentAsString())
                .path("data").path("caseCode").asText();

        mockMvc.perform(get("/api/v1/public/lost-found").param("q", "Mohan"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.length()").value(1))
                .andExpect(jsonPath("$.data[0].reporterPhone").value("98******66"));

        MvcResult polLogin = mockMvc.perform(post("/api/v1/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "identifier": "police.nsk@kumbhsupport.in",
                                  "password": "KumbhStaff@2027"
                                }
                                """))
                .andExpect(status().isOk())
                .andReturn();
        String polToken = objectMapper.readTree(polLogin.getResponse().getContentAsString())
                .path("data").path("token").asText();

        mockMvc.perform(patch("/api/v1/lost-found/" + caseCode)
                        .header("Authorization", "Bearer " + polToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "status": "REUNITED",
                                  "staffNotes": "Family reunited at Tapovan Police Booth"
                                }
                                """))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.status").value("REUNITED"));
    }

    @Test
    void part5CommandDashboardGhatCrowdAdvisoriesAndStaffManagementWork() throws Exception {
        // 1. Pilgrim is forbidden from /api/v1/ops/dashboard and /api/v1/admin/**
        MvcResult pilLogin = mockMvc.perform(post("/api/v1/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "identifier": "9876543210",
                                  "password": "Pilgrim@2027"
                                }
                                """))
                .andExpect(status().isOk())
                .andReturn();
        String pilgrimToken = objectMapper.readTree(pilLogin.getResponse().getContentAsString())
                .path("data").path("token").asText();

        mockMvc.perform(get("/api/v1/ops/dashboard")
                        .header("Authorization", "Bearer " + pilgrimToken))
                .andExpect(status().isForbidden());

        // 2. Admin logs in and updates Ghat crowd level
        MvcResult adminLogin = mockMvc.perform(post("/api/v1/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "identifier": "admin@kumbhsupport.in",
                                  "password": "KumbhAdmin@2027"
                                }
                                """))
                .andExpect(status().isOk())
                .andReturn();
        String adminToken = objectMapper.readTree(adminLogin.getResponse().getContentAsString())
                .path("data").path("token").asText();

        mockMvc.perform(patch("/api/v1/ops/ghats/NSK-TAPOVAN/status")
                        .header("Authorization", "Bearer " + adminToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "crowdLevel": "CRITICAL",
                                  "open": false
                                }
                                """))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.crowdLevel").value("CRITICAL"))
                .andExpect(jsonPath("$.data.open").value(false));

        // 3. Admin publishes and toggles an advisory
        MvcResult advRes = mockMvc.perform(post("/api/v1/admin/advisories")
                        .header("Authorization", "Bearer " + adminToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "city": "NASHIK",
                                  "severity": "URGENT",
                                  "category": "CROWD",
                                  "titleEn": "Tapovan Ghat Temporarily Closed",
                                  "messageEn": "Please divert to Dasak Ghat for next 30 minutes."
                                }
                                """))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.data.active").value(true))
                .andReturn();

        long advId = objectMapper.readTree(advRes.getResponse().getContentAsString())
                .path("data").path("id").asLong();

        mockMvc.perform(patch("/api/v1/admin/advisories/" + advId + "/toggle")
                        .header("Authorization", "Bearer " + adminToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.active").value(false));

        // 4. Admin creates a new staff user and verifies dashboard summary + audit logs
        mockMvc.perform(post("/api/v1/admin/users/staff")
                        .header("Authorization", "Bearer " + adminToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "fullName": "Officer Sawant",
                                  "mobileNumber": "9000000099",
                                  "email": "sawant@kumbhsupport.in",
                                  "password": "StaffPass@2027",
                                  "role": "STAFF_POLICE",
                                  "cityAssigned": "TRIMBAKESHWAR"
                                }
                                """))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.data.role").value("STAFF_POLICE"));

        mockMvc.perform(get("/api/v1/ops/dashboard")
                        .header("Authorization", "Bearer " + adminToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.totalGhats").value(6))
                .andExpect(jsonPath("$.data.recentAuditLogs.length()").value(4));
    }

    @Test
    void part3TransportParkingShuttlesAndAccommodationsWork() throws Exception {
        // 1. Public parking, shuttles, and accommodations lists
        mockMvc.perform(get("/api/v1/public/parking").param("city", "NASHIK"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.length()").value(4));

        mockMvc.perform(get("/api/v1/public/shuttles").param("activeOnly", "true"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.length()").value(6));

        mockMvc.perform(get("/api/v1/public/accommodations").param("stayType", "TENT_CITY"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.length()").value(2));

        // 2. Transport officer logs in and updates parking slots, shuttle frequency, and accommodation spots
        MvcResult trLogin = mockMvc.perform(post("/api/v1/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "identifier": "transport@kumbhsupport.in",
                                  "password": "KumbhStaff@2027"
                                }
                                """))
                .andExpect(status().isOk())
                .andReturn();
        String trToken = objectMapper.readTree(trLogin.getResponse().getContentAsString())
                .path("data").path("token").asText();

        mockMvc.perform(patch("/api/v1/transport/parking/PRK-NSK-ADGAON/status")
                        .header("Authorization", "Bearer " + trToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "availableSlots": 2100,
                                  "open": true
                                }
                                """))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.availableSlots").value(2100));

        mockMvc.perform(patch("/api/v1/transport/shuttles/SHT-NSK-01/status")
                        .header("Authorization", "Bearer " + trToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "frequencyMins": 3,
                                  "active": true
                                }
                                """))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.frequencyMins").value(3));

        mockMvc.perform(patch("/api/v1/accommodations/ACC-NSK-TENT01/status")
                        .header("Authorization", "Bearer " + trToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "availableSpots": 980,
                                  "open": true
                                }
                                """))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.availableSpots").value(980));
    }

    @Test
    void postgresProductionMigrationsExecuteCleanly() {
        Flyway flyway = Flyway.configure()
                .dataSource("jdbc:h2:mem:kumbh_pg_check;MODE=PostgreSQL;DB_CLOSE_DELAY=-1", "sa", "")
                .locations("classpath:db/migration/postgres")
                .load();
        var result = flyway.migrate();
        org.junit.jupiter.api.Assertions.assertEquals(2, result.migrationsExecuted);
    }
}
