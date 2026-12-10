package com.kumbhsupport.common;

import java.security.SecureRandom;
import java.util.function.Predicate;

/**
 * Generates unique, human-readable tracking codes (e.g. KMB27-NSK-A7F39B2C).
 */
public final class CodeGenerator {

    private static final String CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    private static final SecureRandom RANDOM = new SecureRandom();

    private CodeGenerator() {}

    public static String cityTag(String city) {
        if ("NASHIK".equalsIgnoreCase(city)) return "NSK";
        if ("TRIMBAKESHWAR".equalsIgnoreCase(city)) return "TRM";
        return "KMB";
    }

    public static String generateUnique(String prefix, String city, Predicate<String> existsCheck) {
        String tag = cityTag(city);
        for (int attempt = 0; attempt < 15; attempt++) {
            StringBuilder suffix = new StringBuilder(8);
            for (int i = 0; i < 8; i++) {
                suffix.append(CHARS.charAt(RANDOM.nextInt(CHARS.length())));
            }
            String candidate = prefix + "-" + tag + "-" + suffix;
            if (!existsCheck.test(candidate)) {
                return candidate;
            }
        }
        throw new IllegalStateException("Unable to generate unique tracking code for prefix: " + prefix);
    }

    public static String maskPhone(String phone) {
        if (phone == null || phone.length() < 4) return "****";
        return phone.substring(0, 2) + "******" + phone.substring(phone.length() - 2);
    }
}
