-- Reference Seed Data for Sinhasth Kumbh Mela 2027 (PostgreSQL / Neon)

-- 1. Ghats
INSERT INTO KS_GHATS (CODE, CITY, ZONE_NAME, NAME_EN, NAME_MR, NAME_HI, DESCRIPTION_EN, DESCRIPTION_MR, DESCRIPTION_HI, CAPACITY, CROWD_LEVEL, IS_OPEN, HAS_CHANGING_ROOMS, HAS_DRINKING_WATER, HAS_MEDICAL_POST, LATITUDE, LONGITUDE)
VALUES ('NSK-RAMKUND', 'NASHIK', 'Panchavati Core', 'Ramkund Ghat', 'रामकुंड घाट', 'रामकुंड घाट',
        'Sacred bathing ghat on the Godavari river in Panchavati, central site for Nashik Shahi Snan.',
        'पंचवटीतील गोदावरी नदीवरील पवित्र स्नानघाट, नाशिक शाही स्नानाचे प्रमुख ठिकाण.',
        'पंचवटी में गोदावरी नदी पर स्थित पवित्र स्नान घाट, नासिक शाही स्नान का मुख्य स्थल।',
        45000, 'HIGH', 1, 1, 1, 1, 20.007420, 73.792150);

INSERT INTO KS_GHATS (CODE, CITY, ZONE_NAME, NAME_EN, NAME_MR, NAME_HI, DESCRIPTION_EN, DESCRIPTION_MR, DESCRIPTION_HI, CAPACITY, CROWD_LEVEL, IS_OPEN, HAS_CHANGING_ROOMS, HAS_DRINKING_WATER, HAS_MEDICAL_POST, LATITUDE, LONGITUDE)
VALUES ('NSK-TAPOVAN', 'NASHIK', 'Tapovan East', 'Tapovan Laxminarayan Ghat', 'तपोवन लक्ष्मीनारायण घाट', 'तपोवन लक्ष्मीनारायण घाट',
        'Spacious eastern Godavari ghat near Sadhugram, ideal for large pilgrim groups and smooth dispersal.',
        'साधुग्रामजवळील प्रशस्त पूर्व गोदावरी घाट, मोठ्या भाविक समूहांसाठी सुयोग्य.',
        'साधुग्राम के पास विशाल पूर्वी गोदावरी घाट, बड़े श्रद्धालु समूहों के लिए उपयुक्त।',
        60000, 'MODERATE', 1, 1, 1, 1, 19.998610, 73.811240);

INSERT INTO KS_GHATS (CODE, CITY, ZONE_NAME, NAME_EN, NAME_MR, NAME_HI, DESCRIPTION_EN, DESCRIPTION_MR, DESCRIPTION_HI, CAPACITY, CROWD_LEVEL, IS_OPEN, HAS_CHANGING_ROOMS, HAS_DRINKING_WATER, HAS_MEDICAL_POST, LATITUDE, LONGITUDE)
VALUES ('NSK-GANGAPUR', 'NASHIK', 'West Riverfront', 'Someshwar - Gangapur Ghat', 'सोमेश्वर - गंगापूर घाट', 'सोमेश्वर - गंगापुर घाट',
        'Serene upstream Godavari ghat with easy access from outer ring parking and family facilities.',
        'बाह्य रिंग पार्किंगपासून सहज पोहोचता येणारा शांत गोदावरी घाट आणि कौटुंबिक सुविधा.',
        'बाहरी रिंग पार्किंग से आसान पहुंच वाला शांत गोदावरी घाट और पारिवारिक सुविधाएं।',
        30000, 'LOW', 1, 1, 1, 1, 20.025810, 73.733620);

INSERT INTO KS_GHATS (CODE, CITY, ZONE_NAME, NAME_EN, NAME_MR, NAME_HI, DESCRIPTION_EN, DESCRIPTION_MR, DESCRIPTION_HI, CAPACITY, CROWD_LEVEL, IS_OPEN, HAS_CHANGING_ROOMS, HAS_DRINKING_WATER, HAS_MEDICAL_POST, LATITUDE, LONGITUDE)
VALUES ('NSK-DASAK', 'NASHIK', 'Nashik Road Sector', 'Dasak - Panchak Ghat', 'दसक - पंचक घाट', 'दसक - पंचक घाट',
        'Convenient ghat near Nashik Road railway corridor with dedicated shuttle drop-off points.',
        'नाशिक रोड रेल्वे स्थानकाजवळील सोयीस्कर घाट व समर्पित शटल थांबा.',
        'नासिक रोड रेलवे कॉरिडोर के पास सुविधाजनक घाट और समर्पित शटल ड्रॉप-ऑफ।',
        35000, 'LOW', 1, 1, 1, 1, 19.978120, 73.835410);

INSERT INTO KS_GHATS (CODE, CITY, ZONE_NAME, NAME_EN, NAME_MR, NAME_HI, DESCRIPTION_EN, DESCRIPTION_MR, DESCRIPTION_HI, CAPACITY, CROWD_LEVEL, IS_OPEN, HAS_CHANGING_ROOMS, HAS_DRINKING_WATER, HAS_MEDICAL_POST, LATITUDE, LONGITUDE)
VALUES ('TRM-KUSHAVARTA', 'TRIMBAKESHWAR', 'Temple Core', 'Kushavarta Tirtha', 'कुशावर्त तीर्थ', 'कुशावर्त तीर्थ',
        'Revered origin-kund in Trimbakeshwar where Shaiva Akhadas perform the sacred Shahi Snan.',
        'त्र्यंबकेश्वर येथील पवित्र कुशावर्त तीर्थ, जेथे शैव आखाड्यांचे शाही स्नान होते.',
        'त्र्यंबकेश्वर का पवित्र कुशावर्त तीर्थ, जहां शैव अखाड़ों का शाही स्नान होता है।',
        22000, 'HIGH', 1, 1, 1, 1, 19.932420, 73.530540);

INSERT INTO KS_GHATS (CODE, CITY, ZONE_NAME, NAME_EN, NAME_MR, NAME_HI, DESCRIPTION_EN, DESCRIPTION_MR, DESCRIPTION_HI, CAPACITY, CROWD_LEVEL, IS_OPEN, HAS_CHANGING_ROOMS, HAS_DRINKING_WATER, HAS_MEDICAL_POST, LATITUDE, LONGITUDE)
VALUES ('TRM-AHILYA', 'TRIMBAKESHWAR', 'East Approach', 'Ahilya Godavari Sangam Ghat', 'अहिल्या गोदावरी संगम घाट', 'अहिल्या गोदावरी संगम घाट',
        'Expanded pilgrimage bathing zone outside core Trimbakeshwar lanes with shaded queues and medical aid.',
        'त्र्यंबकेश्वर मुख्य मार्गाबाहेरील विस्तारित स्नान क्षेत्र, सावली व वैद्यकीय सुविधेसह.',
        'त्र्यंबकेश्वर के मुख्य मार्ग के बाहर विस्तारित स्नान क्षेत्र, छाया और चिकित्सा सहायता सहित।',
        28000, 'MODERATE', 1, 1, 1, 1, 19.935180, 73.538910);

-- 2. Snan Schedules
INSERT INTO KS_SNAN_SCHEDULES (CODE, CITY, SNAN_DATE, START_TIME, END_TIME, IS_SHAHI_SNAN, TITLE_EN, TITLE_MR, TITLE_HI, TITHI_EN, TITHI_MR, TITHI_HI, RITUAL_NOTES_EN, RITUAL_NOTES_MR, RITUAL_NOTES_HI, PRIMARY_GHAT)
VALUES ('SNAN-2027-01', 'BOTH', DATE '2027-07-17', '05:30', '18:00', 0,
        'Flag Hoisting & Ashadha Shukla Ekadashi Snan', 'ध्वजारोहण व आषाढ शुक्ल एकादशी स्नान', 'ध्वजारोहण एवं आषाढ़ शुक्ल एकादशी स्नान',
        'Ashadha Shukla Ekadashi', 'आषाढ शुक्ल एकादशी', 'आषाढ़ शुक्ल एकादशी',
        'Ceremonial Dhwajarohan marks the auspicious opening of Sinhasth Parva festivities.',
        'ध्वजारोहणाने सिंहस्थ पर्व सोहळ्याची मंगल सुरुवात होते.',
        'ध्वजारोहण के साथ सिंहस्थ पर्व उत्सव का शुभ शुभारंभ होता है।',
        'Ramkund & Kushavarta Tirtha');

INSERT INTO KS_SNAN_SCHEDULES (CODE, CITY, SNAN_DATE, START_TIME, END_TIME, IS_SHAHI_SNAN, TITLE_EN, TITLE_MR, TITLE_HI, TITHI_EN, TITHI_MR, TITHI_HI, RITUAL_NOTES_EN, RITUAL_NOTES_MR, RITUAL_NOTES_HI, PRIMARY_GHAT)
VALUES ('SNAN-2027-02', 'BOTH', DATE '2027-08-02', '04:00', '20:00', 1,
        'First Shahi Snan (Amrit Snan)', 'प्रथम शाही स्नान (अमृत स्नान)', 'प्रथम शाही स्नान (अमृत स्नान)',
        'Shravana Amavasya', 'श्रावण अमावस्या', 'श्रावण अमावस्या',
        'Vaishnava Akhadas bathe at Ramkund (Nashik) and Shaiva Akhadas at Kushavarta (Trimbakeshwar) followed by public snan.',
        'नाशिक रामकुंड येथे वैष्णव आखाडे व त्र्यंबकेश्वर कुशावर्त येथे शैव आखाड्यांचे शाही स्नान, त्यानंतर भाविकांसाठी खुले.',
        'नासिक रामकुंड में वैष्णव अखाड़ों और त्र्यंबकेश्वर कुशावर्त में शैव अखाड़ों का शाही स्नान, उसके बाद आम श्रद्धालुओं के लिए।',
        'Ramkund & Kushavarta Tirtha');

INSERT INTO KS_SNAN_SCHEDULES (CODE, CITY, SNAN_DATE, START_TIME, END_TIME, IS_SHAHI_SNAN, TITLE_EN, TITLE_MR, TITLE_HI, TITHI_EN, TITHI_MR, TITHI_HI, RITUAL_NOTES_EN, RITUAL_NOTES_MR, RITUAL_NOTES_HI, PRIMARY_GHAT)
VALUES ('SNAN-2027-03', 'BOTH', DATE '2027-08-31', '04:00', '21:00', 1,
        'Second Shahi Snan (Main Parvani)', 'द्वितीय शाही स्नान (मुख्य पर्वणी)', 'द्वितीय शाही स्नान (मुख्य पर्वणी)',
        'Bhadrapada Amavasya (Kusha Grahani)', 'भाद्रपद अमावस्या', 'भाद्रपद अमावस्या',
        'Peak Amrit Snan day; outer ring shuttle corridors active 24x7 with staggered ghat entry.',
        'मुख्य अमृत स्नान दिवस; बाह्य रिंग शटल सेवा २४ तास सुरू राहील.',
        'मुख्य अमृत स्नान दिवस; बाहरी रिंग शटल सेवा 24x7 सक्रिय रहेगी।',
        'Ramkund, Tapovan & Kushavarta');

INSERT INTO KS_SNAN_SCHEDULES (CODE, CITY, SNAN_DATE, START_TIME, END_TIME, IS_SHAHI_SNAN, TITLE_EN, TITLE_MR, TITLE_HI, TITHI_EN, TITHI_MR, TITHI_HI, RITUAL_NOTES_EN, RITUAL_NOTES_MR, RITUAL_NOTES_HI, PRIMARY_GHAT)
VALUES ('SNAN-2027-04', 'NASHIK', DATE '2027-09-11', '04:30', '19:30', 1,
        'Third Shahi Snan — Nashik (Rishi Panchami)', 'तृतीय शाही स्नान — नाशिक (ऋषी पंचमी)', 'तृतीय शाही स्नान — नासिक (ऋषि पंचमी)',
        'Bhadrapada Shukla Panchami', 'भाद्रपद शुक्ल पंचमी', 'भाद्रपद शुक्ल पंचमी',
        'Grand Shahi Snan procession of Vaishnava Akhadas from Sadhugram to Ramkund.',
        'साधुग्रामपासून रामकुंडापर्यंत वैष्णव आखाड्यांची भव्य मिरवणूक व शाही स्नान.',
        'साधुग्राम से रामकुंड तक वैष्णव अखाड़ों की भव्य शोभायात्रा और शाही स्नान।',
        'Ramkund Ghat, Nashik');

INSERT INTO KS_SNAN_SCHEDULES (CODE, CITY, SNAN_DATE, START_TIME, END_TIME, IS_SHAHI_SNAN, TITLE_EN, TITLE_MR, TITLE_HI, TITHI_EN, TITHI_MR, TITHI_HI, RITUAL_NOTES_EN, RITUAL_NOTES_MR, RITUAL_NOTES_HI, PRIMARY_GHAT)
VALUES ('SNAN-2027-05', 'TRIMBAKESHWAR', DATE '2027-09-12', '04:30', '19:00', 1,
        'Third Shahi Snan — Trimbakeshwar', 'तृतीय शाही स्नान — त्र्यंबकेश्वर', 'तृतीय शाही स्नान — त्र्यंबकेश्वर',
        'Bhadrapada Shukla Shashthi', 'भाद्रपद शुक्ल षष्ठी', 'भाद्रपद शुक्ल षष्ठी',
        'Sacred culmination Shahi Snan of Dashnami Akhadas at Kushavarta Tirtha.',
        'कुशावर्त तीर्थावर दशनामी आखाड्यांचे पवित्र सांगता शाही स्नान.',
        'कुशावर्त तीर्थ पर दशनामी अखाड़ों का पवित्र समापन शाही स्नान।',
        'Kushavarta Tirtha, Trimbakeshwar');

-- 3. Advisories
INSERT INTO KS_ADVISORIES (CITY, SEVERITY, CATEGORY, TITLE_EN, TITLE_MR, TITLE_HI, MESSAGE_EN, MESSAGE_MR, MESSAGE_HI, IS_ACTIVE)
VALUES ('ALL', 'INFO', 'TRANSPORT',
        'Use Outer Ring Parking & Free Mela Shuttles',
        'बाह्य रिंग पार्किंग व मोफत मेळा शटलचा वापर करा',
        'बाहरी रिंग पार्किंग और मुफ्त मेला शटल का उपयोग करें',
        'Private vehicles are restricted within 5 km of Ramkund and Kushavarta. Park at designated outer hubs for frequent electric shuttle transfers.',
        'रामकुंड व कुशावर्त परिसराच्या ५ किमी आत खाजगी वाहनांना प्रवेश बंद आहे. बाह्य पार्किंग केंद्रांवरून मोफत ई-शटल सेवा उपलब्ध आहे.',
        'रामकुंड और कुशावर्त के 5 किमी दायरे में निजी वाहन प्रतिबंधित हैं। बाहरी पार्किंग हब से नियमित ई-शटल उपलब्ध हैं।',
        1);

INSERT INTO KS_ADVISORIES (CITY, SEVERITY, CATEGORY, TITLE_EN, TITLE_MR, TITLE_HI, MESSAGE_EN, MESSAGE_MR, MESSAGE_HI, IS_ACTIVE)
VALUES ('NASHIK', 'WARNING', 'CROWD',
        'High Crowd at Ramkund — Alternate Ghats Open',
        'रामकुंड घाटावर मोठी गर्दी — पर्यायी घाट खुले आहेत',
        'रामकुंड घाट पर अधिक भीड़ — वैकल्पिक घाट खुले हैं',
        'Pilgrims arriving from Nashik Road and East sectors are advised to use Tapovan Laxminarayan Ghat or Dasak Ghat for faster holy dip access.',
        'नाशिक रोड व पूर्व भागातून येणाऱ्या भाविकांनी जलद स्नानासाठी तपोवन लक्ष्मीनारायण किंवा दसक घाटाचा वापर करावा.',
        'नासिक रोड और पूर्वी क्षेत्र से आने वाले श्रद्धालु त्वरित स्नान के लिए तपोवन लक्ष्मीनारायण या दसक घाट का उपयोग करें।',
        1);

INSERT INTO KS_ADVISORIES (CITY, SEVERITY, CATEGORY, TITLE_EN, TITLE_MR, TITLE_HI, MESSAGE_EN, MESSAGE_MR, MESSAGE_HI, IS_ACTIVE)
VALUES ('ALL', 'URGENT', 'SAFETY',
        '24x7 Pilgrim Helpline & Missing Person Desk',
        '२४ तास भाविक हेल्पलाइन व हरवलेली व्यक्ती मदत कक्ष',
        '24x7 श्रद्धालु हेल्पलाइन और खोया-पाया सहायता केंद्र',
        'For medical emergencies dial 108, police assistance dial 112, and Kumbh Control Room 1927. Keep family ID tags on children and seniors.',
        'वैद्यकीय मदतीसाठी १०८, पोलिसांसाठी ११२ आणि कुंभ नियंत्रण कक्ष १९२७ वर संपर्क साधा. लहान मुले व ज्येष्ठांसोबत ओळखपत्र ठेवा.',
        'चिकित्सा सहायता के लिए 108, पुलिस के लिए 112 और कुंभ कंट्रोल रूम 1927 पर कॉल करें। बच्चों और बुजुर्गों के पास पहचान पत्र रखें।',
        1);

-- 4. Medical Camps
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

-- 5. Outer Parking Zones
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

-- 6. Shuttle Routes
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

-- 7. Verified Accommodations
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
