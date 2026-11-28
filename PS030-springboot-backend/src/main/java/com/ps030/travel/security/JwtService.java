
package com.ps030.travel.security;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;

import javax.crypto.SecretKey;
import java.nio.charset.StandardCharsets;
import java.util.Date;
import java.util.UUID;

import org.springframework.stereotype.Service;

@Service
public class JwtService {

    // Development key: keep this at least 32 bytes long.
    // Move it to an environment variable before production.
    private static final String SECRET =
            "PS030-Travel-Project-Secret-Key-2026-For-JWT";

    private static final long EXPIRATION_TIME =
            60 * 60 * 1000; // 1 hour

    private final SecretKey secretKey = Keys.hmacShaKeyFor(
            SECRET.getBytes(StandardCharsets.UTF_8));

    public String generateToken(String username) {
        Date now = new Date();
        Date expiry = new Date(now.getTime() + EXPIRATION_TIME);

        return Jwts.builder()
                .subject(username)
                .issuedAt(now)
                .expiration(expiry)
                .signWith(secretKey)
                .compact();
    }

    public boolean isTokenValid(String token, String username) {
        try {
            Claims claims = extractClaims(token);

            return username.equals(claims.getSubject())
                    && claims.getExpiration().after(new Date());
        } catch (Exception exception) {
            return false;
        }
    }

    public String extractUsername(String token) {
        return extractClaims(token).getSubject();
    }

    private Claims extractClaims(String token) {
        return Jwts.parser()
                .verifyWith(secretKey)
                .build()
                .parseSignedClaims(token)
                .getPayload();
    }

    public long getExpirationTimeMs() {
        return EXPIRATION_TIME;
    }
}
