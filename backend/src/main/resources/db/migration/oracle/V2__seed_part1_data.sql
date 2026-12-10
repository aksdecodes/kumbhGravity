-- Seed data for Sinhasth Kumbh Mela 2027 (Nashik & Trimbakeshwar)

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

-- 2. 2027 Sinhasth Kumbh Mela Parvani / Shahi Snan Schedule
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

-- 3. Active Advisories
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
