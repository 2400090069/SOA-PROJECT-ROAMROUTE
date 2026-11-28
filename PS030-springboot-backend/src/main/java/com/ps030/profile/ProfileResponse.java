package com.ps030.profile;

public record ProfileResponse (
	Long id,
    String username,
    String fullName,
    String email,
    String phone,
    String profilePhotoUrl
) {
}
