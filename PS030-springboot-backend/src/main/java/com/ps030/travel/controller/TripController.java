
package com.ps030.travel.controller;

import com.ps030.travel.service.TripService;
import com.ps030.travel.service.TripService.SaveTripRequest;
import com.ps030.travel.service.TripService.TripResponse;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/trips")
public class TripController {

    private final TripService tripService;

    public TripController(TripService tripService) {
        this.tripService = tripService;
    }

    // CREATE a new trip
    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public TripResponse createTrip(
            @RequestBody SaveTripRequest request) {
        return tripService.saveTrip(request);
    }

    // READ all trips
    @GetMapping
    public List<TripResponse> getAllTrips() {
        return tripService.getAllTrips();
    }

    // READ one trip by ID
    @GetMapping("/{id}")
    public TripResponse getTrip(@PathVariable UUID id) {
        return tripService.getTrip(id);
    }

    // UPDATE a trip
    @PutMapping("/{id}")
    public TripResponse updateTrip(
            @PathVariable UUID id,
            @RequestBody SaveTripRequest request) {
        return tripService.updateTrip(id, request);
    }

    // DELETE a trip
    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteTrip(@PathVariable UUID id) {
        tripService.deleteTrip(id);
    }
}
