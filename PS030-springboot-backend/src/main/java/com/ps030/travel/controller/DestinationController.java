package com.ps030.travel.controller;

import com.ps030.travel.model.Destination;
import com.ps030.travel.repository.DestinationRepository;
import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/destinations")
public class DestinationController {
    private final DestinationRepository destinations;

    public DestinationController(DestinationRepository destinations) { this.destinations = destinations; }

    @GetMapping
    public List<Destination> list() { return destinations.findAll(); }
}
