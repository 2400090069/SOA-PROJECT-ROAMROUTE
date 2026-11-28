
package com.ps030.travel.service;

import com.ps030.travel.model.Trip;
import com.ps030.travel.model.TripStop;
import com.ps030.travel.repository.TripRepository;
import com.ps030.travel.repository.TripStopRepository;

import org.springframework.http.HttpStatus;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Set;
import java.util.UUID;

@Service
public class TripService {

    private final TripRepository tripRepository;
    private final TripStopRepository stopRepository;
    private final JdbcTemplate jdbcTemplate;

    public TripService(
            TripRepository tripRepository,
            TripStopRepository stopRepository,
            JdbcTemplate jdbcTemplate) {
        this.tripRepository = tripRepository;
        this.stopRepository = stopRepository;
        this.jdbcTemplate = jdbcTemplate;
    }

    public record SaveTripRequest(
            String title,
            List<String> destinationIds
    ) {}

    public record TripResponse(
            UUID id,
            String title,
            String status,
            List<String> destinationIds
    ) {}

    // CREATE: Save a new trip and its ordered stops.
    @Transactional
    public TripResponse saveTrip(SaveTripRequest request) {

        if (request == null
                || request.destinationIds() == null
                || request.destinationIds().isEmpty()
                || request.destinationIds().size() > 12) {
            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "Choose between 1 and 12 destinations"
            );
        }

        List<String> ids = request.destinationIds();

        if (ids.stream().anyMatch(
                id -> id == null || id.isBlank())) {
            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "Invalid destination ID"
            );
        }

        if (new HashSet<>(ids).size() != ids.size()) {
            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "Duplicate destinations are not allowed"
            );
        }

        // Verify that every destination exists.
        for (String destinationId : ids) {
            Integer count = jdbcTemplate.queryForObject(
                "SELECT COUNT(*) FROM public.\"Destination\" WHERE id = ?",
                Integer.class,
                destinationId
            );

            if (count == null || count == 0) {
                throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Unknown destination: " + destinationId
                );
            }
        }

        String title = request.title();

        if (title == null || title.isBlank()) {
            title = "My India Trip";
        }

        title = title.trim();

        if (title.length() > 150) {
            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "Trip title is too long"
            );
        }

        Trip trip = tripRepository.save(new Trip(title));

        List<TripStop> stops = new ArrayList<>();

        for (int i = 0; i < ids.size(); i++) {
            stops.add(new TripStop(
                trip.getId(),
                ids.get(i),
                i + 1
            ));
        }

        stopRepository.saveAll(stops);

        return new TripResponse(
            trip.getId(),
            trip.getTitle(),
            trip.getStatus(),
            List.copyOf(ids)
        );
    }

    // READ ALL: Retrieve every trip with its stops.
    @Transactional(readOnly = true)
    public List<TripResponse> getAllTrips() {

        List<Trip> trips = tripRepository.findAll();
        List<TripResponse> responses = new ArrayList<>();

        for (Trip trip : trips) {
            UUID tripId = trip.getId();

            List<String> ids = stopRepository
                .findByTripIdOrderByStopOrderAsc(tripId)
                .stream()
                .map(TripStop::getDestinationId)
                .toList();

            responses.add(new TripResponse(
                tripId,
                trip.getTitle(),
                trip.getStatus(),
                ids
            ));
        }

        return responses;
    }

    // READ ONE: Retrieve one trip by ID.
    @Transactional(readOnly = true)
    public TripResponse getTrip(UUID tripId) {

        Trip trip = tripRepository.findById(tripId)
            .orElseThrow(() -> new ResponseStatusException(
                HttpStatus.NOT_FOUND,
                "Trip not found"
            ));

        List<String> ids = stopRepository
            .findByTripIdOrderByStopOrderAsc(tripId)
            .stream()
            .map(TripStop::getDestinationId)
            .toList();

        return new TripResponse(
            trip.getId(),
            trip.getTitle(),
            trip.getStatus(),
            ids
        );
    }

    // UPDATE: Change the trip title and preserve its stops.
    @Transactional
    public TripResponse updateTrip(
            UUID tripId,
            SaveTripRequest request) {

        if (request == null
                || request.title() == null
                || request.title().isBlank()) {
            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "Trip title is required"
            );
        }

        String title = request.title().trim();

        if (title.length() > 150) {
            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "Trip title is too long"
            );
        }

        Trip trip = tripRepository.findById(tripId)
            .orElseThrow(() -> new ResponseStatusException(
                HttpStatus.NOT_FOUND,
                "Trip not found"
            ));

        trip.setTitle(title);
        tripRepository.save(trip);

        List<String> ids = stopRepository
            .findByTripIdOrderByStopOrderAsc(tripId)
            .stream()
            .map(TripStop::getDestinationId)
            .toList();

        return new TripResponse(
            trip.getId(),
            trip.getTitle(),
            trip.getStatus(),
            ids
        );
    }

    // DELETE: Remove stops first, then the trip.
    @Transactional
    public void deleteTrip(UUID tripId) {

        Trip trip = tripRepository.findById(tripId)
            .orElseThrow(() -> new ResponseStatusException(
                HttpStatus.NOT_FOUND,
                "Trip not found"
            ));

        List<TripStop> stops =
            stopRepository.findByTripIdOrderByStopOrderAsc(tripId);

        stopRepository.deleteAll(stops);
        tripRepository.delete(trip);
    }
}
