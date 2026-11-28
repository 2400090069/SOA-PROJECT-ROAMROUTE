
package com.ps030.travel.auth;

public record LoginResponse(
        String token,
        String tokenType,
        long expiresInMs
) {
}
