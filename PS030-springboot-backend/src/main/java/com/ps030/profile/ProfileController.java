
package com.ps030.profile;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/profile")
public class ProfileController {

    private final ProfileService profileService;

    public ProfileController(ProfileService profileService) {
        this.profileService = profileService;
    }

    // Get the currently logged-in user's profile
    @GetMapping
    public ResponseEntity<ProfileResponse> getProfile(
            Authentication authentication) {

        String username = authentication.getName();

        ProfileResponse profile =
                profileService.getProfile(username);

        return ResponseEntity.ok(profile);
    }

    // Update the currently logged-in user's profile
    @PutMapping
    public ResponseEntity<ProfileResponse> updateProfile(
            Authentication authentication,
            @RequestBody UpdateProfileRequest request) {

        String username = authentication.getName();

        ProfileResponse updatedProfile =
                profileService.updateProfile(username, request);

        return ResponseEntity.ok(updatedProfile);
    }
}
