
package com.ps030.profile;

import com.ps030.travel.model.AppUser;
import com.ps030.travel.repository.AppUserRepository;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

@Service
public class ProfileService {

    private final AppUserRepository userRepository;

    public ProfileService(AppUserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @Transactional(readOnly = true)
    public ProfileResponse getProfile(String username) {

        AppUser user = findUser(username);

        return toResponse(user);
    }

    @Transactional
    public ProfileResponse updateProfile(
            String username,
            UpdateProfileRequest request) {

        if (request == null) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Profile details are required");
        }

        AppUser user = findUser(username);

        user.setFullName(clean(request.fullName()));
        user.setEmail(clean(request.email()));
        user.setPhone(clean(request.phone()));
        user.setProfilePhotoUrl(clean(request.profilePhotoUrl()));

        return toResponse(user);
    }

    private AppUser findUser(String username) {

        return userRepository.findByUsername(username)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "User not found"));
    }

    private String clean(String value) {
        return value == null || value.isBlank()
                ? null
                : value.trim();
    }

    private ProfileResponse toResponse(AppUser user) {

        return new ProfileResponse(
                user.getId(),
                user.getUsername(),
                user.getFullName(),
                user.getEmail(),
                user.getPhone(),
                user.getProfilePhotoUrl()
        );
    }
}
