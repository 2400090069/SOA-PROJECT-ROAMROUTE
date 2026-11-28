
package com.ps030.travel.repository;

import com.ps030.travel.model.Trip;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.UUID;

public interface TripRepository
        extends JpaRepository<Trip, UUID> {
}
