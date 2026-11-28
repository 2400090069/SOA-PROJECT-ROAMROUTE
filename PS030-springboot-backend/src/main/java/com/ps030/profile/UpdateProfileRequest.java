
package com.ps030.profile;

public record UpdateProfileRequest(
        String fullName,
        String email,
        String phone,
        String profilePhotoUrl
) {
}
