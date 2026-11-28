
package com.ps030.travel.model;

import jakarta.persistence.*;
import java.util.UUID;

@Entity
@Table(name = "ps030_trip_stops")
public class TripStop {

    @Id
    private UUID id;

    @Column(name = "trip_id", nullable = false)
    private UUID tripId;

    @Column(name = "destination_id", nullable = false)
    private String destinationId;

    @Column(name = "stop_order", nullable = false)
    private int stopOrder;

    public TripStop() {
    }

    public TripStop(UUID tripId, String destinationId, int stopOrder) {
        this.id = UUID.randomUUID();
        this.tripId = tripId;
        this.destinationId = destinationId;
        this.stopOrder = stopOrder;
    }

    public UUID getId() {
        return id;
    }

    public UUID getTripId() {
        return tripId;
    }

    public String getDestinationId() {
        return destinationId;
    }

    public int getStopOrder() {
        return stopOrder;
    }
}
