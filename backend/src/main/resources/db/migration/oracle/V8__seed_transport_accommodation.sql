-- Seed Outer Parking Zones, Shuttle Routes, and Verified Accommodations (Nashik & Trimbakeshwar)

-- 1. Outer Parking Zones
INSERT INTO KS_PARKING_ZONES (CODE, CITY, SECTOR_NAME, VEHICLE_TYPE, NAME_EN, NAME_MR, NAME_HI, APPROACH_HIGHWAY, TOTAL_SLOTS, AVAILABLE_SLOTS, SHUTTLE_AVAILABLE, IS_OPEN)
VALUES ('PRK-NSK-ADGAON', 'NASHIK', 'Adgaon East Hub', 'MIXED',
        'Adgaon Outer Ring Mega Parking', 'आडगाव बाह्य रिंग महापार्किंग', 'आडगांव बाहरी रिंग मेगा पार्किंग',
        'Mumbai–Agra Highway (NH-160)', 4500, 2850, 1, 1);

INSERT INTO KS_PARKING_ZONES (CODE, CITY, SECTOR_NAME, VEHICLE_TYPE, NAME_EN, NAME_MR, NAME_HI, APPROACH_HIGHWAY, TOTAL_SLOTS, AVAILABLE_SLOTS, SHUTTLE_AVAILABLE, IS_OPEN)
VALUES ('PRK-NSK-SINNAR', 'NASHIK', 'Sinnar Phata South', 'BUS_COACH',
        'Nashik Road – Sinnar Bus & Coach Terminal', 'नाशिक रोड – सिन्नर बस व कोच तळ', 'नासिक रोड – सिन्नर बस एवं कोच पार्किंग',
        'Pune–Nashik Highway (NH-60)', 1800, 1120, 1, 1);

INSERT INTO KS_PARKING_ZONES (CODE, CITY, SECTOR_NAME, VEHICLE_TYPE, NAME_EN, NAME_MR, NAME_HI, APPROACH_HIGHWAY, TOTAL_SLOTS, AVAILABLE_SLOTS, SHUTTLE_AVAILABLE, IS_OPEN)
VALUES ('PRK-NSK-PATHARDI', 'NASHIK', 'Pathardi West Ring', 'CAR_SUV',
        'Pathardi Phata Pilgrim Car Park', 'पाथर्डी फाटा कार पार्किंग', 'पाथर्डी फाटा यात्री कार पार्किंग',
        'Mumbai–Nashik Corridor (NH-160)', 3200, 1940, 1, 1);

INSERT INTO KS_PARKING_ZONES (CODE, CITY, SECTOR_NAME, VEHICLE_TYPE, NAME_EN, NAME_MR, NAME_HI, APPROACH_HIGHWAY, TOTAL_SLOTS, AVAILABLE_SLOTS, SHUTTLE_AVAILABLE, IS_OPEN)
VALUES ('PRK-NSK-MASHRUL', 'NASHIK', 'Dindori Road North', 'TWO_WHEELER',
        'Mhasrul Two-Wheeler & Light Vehicle Hub', 'म्हसरूळ दुचाकी पार्किंग केंद्र', 'म्हसरूल दोपहिया एवं हल्के वाहन केंद्र',
        'Dindori – Peth State Highway', 2500, 1760, 1, 1);

INSERT INTO KS_PARKING_ZONES (CODE, CITY, SECTOR_NAME, VEHICLE_TYPE, NAME_EN, NAME_MR, NAME_HI, APPROACH_HIGHWAY, TOTAL_SLOTS, AVAILABLE_SLOTS, SHUTTLE_AVAILABLE, IS_OPEN)
VALUES ('PRK-TRM-ANJANERI', 'TRIMBAKESHWAR', 'Anjaneri Corridor', 'CAR_SUV',
        'Anjaneri Phata Outer Holding Park', 'अंजनेरी फाटा बाह्य वाहनतळ', 'अंजनेरी फाटा बाहरी पार्किंग',
        'Nashik–Trimbakeshwar Highway', 2400, 1380, 1, 1);

INSERT INTO KS_PARKING_ZONES (CODE, CITY, SECTOR_NAME, VEHICLE_TYPE, NAME_EN, NAME_MR, NAME_HI, APPROACH_HIGHWAY, TOTAL_SLOTS, AVAILABLE_SLOTS, SHUTTLE_AVAILABLE, IS_OPEN)
VALUES ('PRK-TRM-PAHINE', 'TRIMBAKESHWAR', 'Pahine West Approach', 'BUS_COACH',
        'Pahine – Jawhar Road Pilgrim Bus Hub', 'पहिणे – जव्हार रोड बस पार्किंग', 'पहिणे – जव्हार रोड यात्री बस हब',
        'Ghoti – Trimbak – Jawhar Road', 1400, 910, 1, 1);

-- 2. Shuttle Routes
INSERT INTO KS_SHUTTLE_ROUTES (CODE, CITY, ROUTE_NAME_EN, ROUTE_NAME_MR, ROUTE_NAME_HI, ORIGIN_HUB, DESTINATION_GHAT, FREQUENCY_MINS, OPERATING_HOURS, IS_FREE, FARE_INR, IS_ACTIVE)
VALUES ('SHT-NSK-01', 'NASHIK',
        'Adgaon Hub ↔ Tapovan & Ramkund Corridor',
        'आडगाव हब ↔ तपोवन व रामकुंड मार्ग',
        'आडगांव हब ↔ तपोवन और रामकुंड कॉरिडोर',
        'Adgaon Outer Ring Mega Parking', 'Tapovan Laxminarayan Ghat', 5, '24x7', 1, 0, 1);

INSERT INTO KS_SHUTTLE_ROUTES (CODE, CITY, ROUTE_NAME_EN, ROUTE_NAME_MR, ROUTE_NAME_HI, ORIGIN_HUB, DESTINATION_GHAT, FREQUENCY_MINS, OPERATING_HOURS, IS_FREE, FARE_INR, IS_ACTIVE)
VALUES ('SHT-NSK-02', 'NASHIK',
        'Nashik Road Railway Station ↔ Dasak & Tapovan',
        'नाशिक रोड रेल्वे स्थानक ↔ दसक व तपोवन',
        'नासिक रोड रेलवे स्टेशन ↔ दसक और तपोवन',
        'Nashik Road Railway Station', 'Dasak - Panchak Ghat', 6, '24x7', 1, 0, 1);

INSERT INTO KS_SHUTTLE_ROUTES (CODE, CITY, ROUTE_NAME_EN, ROUTE_NAME_MR, ROUTE_NAME_HI, ORIGIN_HUB, DESTINATION_GHAT, FREQUENCY_MINS, OPERATING_HOURS, IS_FREE, FARE_INR, IS_ACTIVE)
VALUES ('SHT-NSK-03', 'NASHIK',
        'Pathardi Car Park ↔ Someshwar Gangapur Ghat',
        'पाथर्डी पार्किंग ↔ सोमेश्वर गंगापूर घाट',
        'पाथर्डी कार पार्क ↔ सोमेश्वर गंगापुर घाट',
        'Pathardi Phata Pilgrim Car Park', 'Someshwar - Gangapur Ghat', 8, '04:00 - 23:00', 1, 0, 1);

INSERT INTO KS_SHUTTLE_ROUTES (CODE, CITY, ROUTE_NAME_EN, ROUTE_NAME_MR, ROUTE_NAME_HI, ORIGIN_HUB, DESTINATION_GHAT, FREQUENCY_MINS, OPERATING_HOURS, IS_FREE, FARE_INR, IS_ACTIVE)
VALUES ('SHT-TRM-01', 'TRIMBAKESHWAR',
        'Anjaneri Outer Park ↔ Kushavarta Approach Gate',
        'अंजनेरी बाह्य तळ ↔ कुशावर्त प्रवेशद्वार',
        'अंजनेरी आउटर पार्क ↔ कुशावर्त प्रवेश द्वार',
        'Anjaneri Phata Outer Holding Park', 'Ahilya Godavari Sangam & Kushavarta', 4, '24x7', 1, 0, 1);

INSERT INTO KS_SHUTTLE_ROUTES (CODE, CITY, ROUTE_NAME_EN, ROUTE_NAME_MR, ROUTE_NAME_HI, ORIGIN_HUB, DESTINATION_GHAT, FREQUENCY_MINS, OPERATING_HOURS, IS_FREE, FARE_INR, IS_ACTIVE)
VALUES ('SHT-TRM-02', 'TRIMBAKESHWAR',
        'Pahine Bus Hub ↔ Trimbakeshwar East Holding Zone',
        'पहिणे बस तळ ↔ त्र्यंबकेश्वर पूर्व प्रवेश',
        'पहिणे बस हब ↔ त्र्यंबकेश्वर पूर्वी जोन',
        'Pahine – Jawhar Road Pilgrim Bus Hub', 'Kushavarta Tirtha East Approach', 7, '04:00 - 22:30', 1, 0, 1);

INSERT INTO KS_SHUTTLE_ROUTES (CODE, CITY, ROUTE_NAME_EN, ROUTE_NAME_MR, ROUTE_NAME_HI, ORIGIN_HUB, DESTINATION_GHAT, FREQUENCY_MINS, OPERATING_HOURS, IS_FREE, FARE_INR, IS_ACTIVE)
VALUES ('SHT-INT-01', 'INTERCITY',
        'Nashik CBS ↔ Trimbakeshwar Outer Transit Express',
        'नाशिक सीबीएस ↔ त्र्यंबकेश्वर इंटरसिटी शटल',
        'नासिक सीबीएस ↔ त्र्यंबकेश्वर इंटरसिटी शटल',
        'Nashik Central Bus Stand (CBS)', 'Anjaneri Phata Outer Holding Park', 12, '24x7', 0, 40, 1);

-- 3. Verified Accommodations
INSERT INTO KS_ACCOMMODATIONS (CODE, CITY, STAY_TYPE, NAME_EN, NAME_MR, NAME_HI, ADDRESS_EN, ADDRESS_MR, ADDRESS_HI, TOTAL_CAPACITY, AVAILABLE_SPOTS, PRICE_PER_NIGHT_INR, IS_VERIFIED, IS_OPEN, CONTACT_PHONE, HAS_LOCKERS, HAS_MEALS)
VALUES ('ACC-NSK-TENT01', 'NASHIK', 'TENT_CITY',
        'Tapovan Sinhasth Pilgrim Tent City', 'तपोवन सिंहस्थ यात्री तंबू नगरी', 'तपोवन सिंहस्थ यात्री टेंट सिटी',
        'Sector A, Tapovan Sadhugram Road, Nashik',
        'सेक्टर अ, तपोवन साधुग्राम रस्ता, नाशिक',
        'सेक्टर ए, तपोवन साधुग्राम रोड, नासिक',
        2500, 1140, 950, 1, 1, '02532510700', 1, 1);

INSERT INTO KS_ACCOMMODATIONS (CODE, CITY, STAY_TYPE, NAME_EN, NAME_MR, NAME_HI, ADDRESS_EN, ADDRESS_MR, ADDRESS_HI, TOTAL_CAPACITY, AVAILABLE_SPOTS, PRICE_PER_NIGHT_INR, IS_VERIFIED, IS_OPEN, CONTACT_PHONE, HAS_LOCKERS, HAS_MEALS)
VALUES ('ACC-NSK-BHAKTA01', 'NASHIK', 'BHAKTA_NIWAS',
        'Panchavati Shri Ram Bhakta Niwas', 'पंचवटी श्रीराम भक्त निवास', 'पंचवटी श्रीराम भक्त निवास',
        'Near Kalaram Temple South Lane, Panchavati, Nashik',
        'काळाराम मंदिर दक्षिण गल्लीजवळ, पंचवटी, नाशिक',
        'कालाराम मंदिर दक्षिण लेन के पास, पंचवटी, नासिक',
        600, 215, 450, 1, 1, '02532510711', 1, 1);

INSERT INTO KS_ACCOMMODATIONS (CODE, CITY, STAY_TYPE, NAME_EN, NAME_MR, NAME_HI, ADDRESS_EN, ADDRESS_MR, ADDRESS_HI, TOTAL_CAPACITY, AVAILABLE_SPOTS, PRICE_PER_NIGHT_INR, IS_VERIFIED, IS_OPEN, CONTACT_PHONE, HAS_LOCKERS, HAS_MEALS)
VALUES ('ACC-NSK-SHELTER01', 'NASHIK', 'GOVT_SHELTER',
        'Nashik Road Railway Free Pilgrim Yatri Niwas', 'नाशिक रोड मोफत यात्री निवारा', 'नासिक रोड निशुल्क यात्री निवास',
        'Opposite Nashik Road Station East Gate, Nashik',
        'नाशिक रोड स्थानक पूर्व प्रवेशद्वारासमोर, नाशिक',
        'नासिक रोड स्टेशन पूर्वी गेट के सामने, नासिक',
        1200, 680, 0, 1, 1, '02532460722', 1, 0);

INSERT INTO KS_ACCOMMODATIONS (CODE, CITY, STAY_TYPE, NAME_EN, NAME_MR, NAME_HI, ADDRESS_EN, ADDRESS_MR, ADDRESS_HI, TOTAL_CAPACITY, AVAILABLE_SPOTS, PRICE_PER_NIGHT_INR, IS_VERIFIED, IS_OPEN, CONTACT_PHONE, HAS_LOCKERS, HAS_MEALS)
VALUES ('ACC-NSK-DHARAM01', 'NASHIK', 'DHARAMSHALA',
        'Godavari Seva Samiti Dharamshala', 'गोदावरी सेवा समिती धर्मशाळा', 'गोदावरी सेवा समिति धर्मशाला',
        'Gangapur Road, Near Someshwar Temple, Nashik',
        'गंगापूर रोड, सोमेश्वर मंदिराजवळ, नाशिक',
        'गंगापुर रोड, सोमेश्वर मंदिर के पास, नासिक',
        450, 190, 250, 1, 1, '02532340733', 1, 1);

INSERT INTO KS_ACCOMMODATIONS (CODE, CITY, STAY_TYPE, NAME_EN, NAME_MR, NAME_HI, ADDRESS_EN, ADDRESS_MR, ADDRESS_HI, TOTAL_CAPACITY, AVAILABLE_SPOTS, PRICE_PER_NIGHT_INR, IS_VERIFIED, IS_OPEN, CONTACT_PHONE, HAS_LOCKERS, HAS_MEALS)
VALUES ('ACC-TRM-BHAKTA01', 'TRIMBAKESHWAR', 'BHAKTA_NIWAS',
        'Trimbakeshwar Jyotirlinga Trust Bhakta Niwas', 'त्र्यंबकेश्वर ज्योतिर्लिंग भक्त निवास', 'त्र्यंबकेश्वर ज्योतिर्लिंग ट्रस्ट भक्त निवास',
        'Near Main Temple East Approach, Trimbakeshwar',
        'मुख्य मंदिर पूर्व मार्गाजवळ, त्र्यंबकेश्वर',
        'मुख्य मंदिर पूर्वी मार्ग के पास, त्र्यंबकेश्वर',
        800, 240, 500, 1, 1, '02594233700', 1, 1);

INSERT INTO KS_ACCOMMODATIONS (CODE, CITY, STAY_TYPE, NAME_EN, NAME_MR, NAME_HI, ADDRESS_EN, ADDRESS_MR, ADDRESS_HI, TOTAL_CAPACITY, AVAILABLE_SPOTS, PRICE_PER_NIGHT_INR, IS_VERIFIED, IS_OPEN, CONTACT_PHONE, HAS_LOCKERS, HAS_MEALS)
VALUES ('ACC-TRM-TENT01', 'TRIMBAKESHWAR', 'TENT_CITY',
        'Brahmagiri Kumbh Eco Tent Camp', 'ब्रह्मगिरी कुंभ इको तंबू शिबिर', 'ब्रह्मगिरी कुंभ इको टेंट कैंप',
        'Anjaneri – Trimbak Holding Corridor, Trimbakeshwar',
        'अंजनेरी – त्र्यंबक मार्ग, त्र्यंबकेश्वर',
        'अंजनेरी – त्र्यंबक कॉरिडोर, त्र्यंबकेश्वर',
        1500, 820, 800, 1, 1, '02594233744', 1, 1);
