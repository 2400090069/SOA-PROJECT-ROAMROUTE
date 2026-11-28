package com.ps030.travel.model;

public record Destination(
        String id, String name, String state, String region,
        double latitude, double longitude, String description, String tagline) {}
