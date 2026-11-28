package com.ps030.travel.controller;

import java.util.Map;
import org.springframework.dao.DataAccessException;
import org.springframework.http.ResponseEntity;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class HealthController {
    private final JdbcTemplate jdbc;
    public HealthController(JdbcTemplate jdbc) { this.jdbc = jdbc; }

    @GetMapping("/api/health")
    public Map<String, String> health() { return Map.of("status", "ok", "service", "ps030-springboot"); }

    @GetMapping("/api/health/database")
    public ResponseEntity<?> databaseHealth() {
        try {
            Integer count = jdbc.queryForObject("SELECT COUNT(*) FROM \"Destination\"", Integer.class);
            return ResponseEntity.ok(Map.of("status", "ok", "database", "connected", "destinations", count == null ? 0 : count));
        } catch (DataAccessException ex) {
            return ResponseEntity.status(503).body(Map.of("status", "error", "database", "unavailable"));
        }
    }
}
