
package com.ps030.travel.auth;

public record LoginRequest(
        String username,
        String password
) {
}
