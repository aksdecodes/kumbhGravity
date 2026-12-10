-- Seed Medical Camps and Initial Lost & Found / Helpdesk Cases (Nashik & Trimbakeshwar)

INSERT INTO KS_MEDICAL_CAMPS (CODE, CITY, ZONE_NAME, CAMP_TYPE, NAME_EN, NAME_MR, NAME_HI, ADDRESS_EN, ADDRESS_MR, ADDRESS_HI, TOTAL_BEDS, AVAILABLE_BEDS, AMBULANCES_AVAILABLE, IS_24X7, IS_OPEN, CONTACT_PHONE, LATITUDE, LONGITUDE)
VALUES ('MED-NSK-PANCHAVATI', 'NASHIK', 'Panchavati Core', 'BASE_HOSPITAL',
        'Panchavati Kumbh Base Hospital', 'पंचवटी कुंभ आधार रुग्णालय', 'पंचवटी कुंभ आधार अस्पताल',
        'Near Kalaram Temple East Gate, Panchavati, Nashik',
        'काळाराम मंदिर पूर्व प्रवेशद्वाराजवळ, पंचवटी, नाशिक',
        'कालाराम मंदिर पूर्वी द्वार के पास, पंचवटी, नासिक',
        120, 74, 8, 1, 1, '02532510108', 20.008100, 73.796200);

INSERT INTO KS_MEDICAL_CAMPS (CODE, CITY, ZONE_NAME, CAMP_TYPE, NAME_EN, NAME_MR, NAME_HI, ADDRESS_EN, ADDRESS_MR, ADDRESS_HI, TOTAL_BEDS, AVAILABLE_BEDS, AMBULANCES_AVAILABLE, IS_24X7, IS_OPEN, CONTACT_PHONE, LATITUDE, LONGITUDE)
VALUES ('MED-NSK-RAMKUND', 'NASHIK', 'Ramkund Sector', 'FIRST_AID_POST',
        'Ramkund Ghat Emergency First-Aid Post', 'रामकुंड घाट तात्काळ प्रथमोपचार केंद्र', 'रामकुंड घाट आपातकालीन प्राथमिक चिकित्सा केंद्र',
        'Goda Park North Bank, Ramkund Ghat, Nashik',
        'गोदा पार्क उत्तर किनारा, रामकुंड घाट, नाशिक',
        'गोदा पार्क उत्तरी तट, रामकुंड घाट, नासिक',
        20, 14, 4, 1, 1, '02532510112', 20.007650, 73.791800);

INSERT INTO KS_MEDICAL_CAMPS (CODE, CITY, ZONE_NAME, CAMP_TYPE, NAME_EN, NAME_MR, NAME_HI, ADDRESS_EN, ADDRESS_MR, ADDRESS_HI, TOTAL_BEDS, AVAILABLE_BEDS, AMBULANCES_AVAILABLE, IS_24X7, IS_OPEN, CONTACT_PHONE, LATITUDE, LONGITUDE)
VALUES ('MED-NSK-TAPOVAN', 'NASHIK', 'Tapovan Sadhugram', 'MEDICAL_CAMP',
        'Tapovan Sadhugram Field Medical Camp', 'तपोवन साधुग्राम वैद्यकीय शिबिर', 'तपोवन साधुग्राम चिकित्सा शिविर',
        'Sector B, Sadhugram Approach Road, Tapovan, Nashik',
        'सेक्टर ब, साधुग्राम मुख्य रस्ता, तपोवन, नाशिक',
        'सेक्टर बी, साधुग्राम अप्रोच रोड, तपोवन, नासिक',
        60, 42, 5, 1, 1, '02532510199', 19.999120, 73.810400);

INSERT INTO KS_MEDICAL_CAMPS (CODE, CITY, ZONE_NAME, CAMP_TYPE, NAME_EN, NAME_MR, NAME_HI, ADDRESS_EN, ADDRESS_MR, ADDRESS_HI, TOTAL_BEDS, AVAILABLE_BEDS, AMBULANCES_AVAILABLE, IS_24X7, IS_OPEN, CONTACT_PHONE, LATITUDE, LONGITUDE)
VALUES ('MED-NSK-DASAK', 'NASHIK', 'Nashik Road Corridor', 'MEDICAL_CAMP',
        'Nashik Road Pilgrim Transit Clinic', 'नाशिक रोड यात्री वैद्यकीय केंद्र', 'नासिक रोड यात्री चिकित्सा केंद्र',
        'Near Dasak Shuttle Holding Zone, Nashik Road',
        'दसक शटल थांब्याजवळ, नाशिक रोड',
        'दसक शटल होल्डिंग जोन के पास, नासिक रोड',
        40, 31, 3, 1, 1, '02532460108', 19.977500, 73.836100);

INSERT INTO KS_MEDICAL_CAMPS (CODE, CITY, ZONE_NAME, CAMP_TYPE, NAME_EN, NAME_MR, NAME_HI, ADDRESS_EN, ADDRESS_MR, ADDRESS_HI, TOTAL_BEDS, AVAILABLE_BEDS, AMBULANCES_AVAILABLE, IS_24X7, IS_OPEN, CONTACT_PHONE, LATITUDE, LONGITUDE)
VALUES ('MED-TRM-KUSHAVARTA', 'TRIMBAKESHWAR', 'Temple Core', 'FIRST_AID_POST',
        'Kushavarta Tirtha Trauma & First-Aid Post', 'कुशावर्त तीर्थ प्रथमोपचार केंद्र', 'कुशावर्त तीर्थ ट्रॉमा एवं प्राथमिक चिकित्सा केंद्र',
        'East Plaza, Kushavarta Tirtha, Trimbakeshwar',
        'पूर्व प्रांगण, कुशावर्त तीर्थ, त्र्यंबकेश्वर',
        'पूर्वी प्लाजा, कुशावर्त तीर्थ, त्र्यंबकेश्वर',
        25, 18, 4, 1, 1, '02594233108', 19.932600, 73.531100);

INSERT INTO KS_MEDICAL_CAMPS (CODE, CITY, ZONE_NAME, CAMP_TYPE, NAME_EN, NAME_MR, NAME_HI, ADDRESS_EN, ADDRESS_MR, ADDRESS_HI, TOTAL_BEDS, AVAILABLE_BEDS, AMBULANCES_AVAILABLE, IS_24X7, IS_OPEN, CONTACT_PHONE, LATITUDE, LONGITUDE)
VALUES ('MED-TRM-CIVIL', 'TRIMBAKESHWAR', 'East Approach', 'BASE_HOSPITAL',
        'Trimbakeshwar Sub-District Kumbh Hospital', 'त्र्यंबकेश्वर उपजिल्हा कुंभ रुग्णालय', 'त्र्यंबकेश्वर उप-जिला कुंभ अस्पताल',
        'Main Nashik-Trimbak Highway Approach, Trimbakeshwar',
        'मुख्य नाशिक-त्र्यंबक महामार्ग प्रवेश, त्र्यंबकेश्वर',
        'मुख्य नासिक-त्र्यंबक हाईवे प्रवेश, त्र्यंबकेश्वर',
        90, 61, 6, 1, 1, '02594233200', 19.936200, 73.541500);

-- Sample Lost & Found records for immediate demonstration
INSERT INTO KS_LOST_FOUND (CASE_CODE, REPORT_TYPE, CITY, LAST_SEEN_LOCATION, SUBJECT_NAME, AGE, GENDER, DESCRIPTION, REPORTER_NAME, REPORTER_PHONE, STATUS, STAFF_NOTES)
VALUES ('LF27-NSK-DEMO01', 'FOUND_PERSON', 'NASHIK', 'Ramkund Ghat Police Helpdesk Booth #2',
        'Rameshwar Shinde (Senior Pilgrim)', 72, 'MALE',
        'Wearing white kurta-dhoti and saffron scarf; speaks Marathi. Safe at Panchavati Helpdesk.',
        'Inspector Deshmukh', '9000000002', 'OPEN', 'Waiting for family verification at Booth #2');

INSERT INTO KS_LOST_FOUND (CASE_CODE, REPORT_TYPE, CITY, LAST_SEEN_LOCATION, SUBJECT_NAME, AGE, GENDER, DESCRIPTION, REPORTER_NAME, REPORTER_PHONE, STATUS, STAFF_NOTES)
VALUES ('LF27-TRM-DEMO02', 'FOUND_ITEM', 'TRIMBAKESHWAR', 'Kushavarta East Shoe Stand',
        'Blue Pilgrim Backpack with Aadhaar Folder', NULL, NULL,
        'Medium navy backpack found near East Shoe Stand containing water bottle and documents.',
        'Helpdesk Volunteer', '9000000002', 'OPEN', 'Deposited at Trimbakeshwar Lost & Found Counter');
