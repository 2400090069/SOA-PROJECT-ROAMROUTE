package com.ps030.travel.repository;

import com.ps030.travel.model.Destination;
import java.util.List;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

@Repository
public class DestinationRepository {
    private final JdbcTemplate jdbc;

    public DestinationRepository(JdbcTemplate jdbc) { this.jdbc = jdbc; }

    public List<Destination> findAll() {
        // Quoted names preserve the casing Prisma originally used in PostgreSQL.
        return jdbc.query("""
                SELECT "id", "name", "state", "region", "latitude", "longitude",
                       "description", "tagline"
                FROM "Destination"
                ORDER BY "name"
                """, (rs, rowNum) -> new Destination(
                rs.getString("id"), rs.getString("name"), rs.getString("state"),
                rs.getString("region"), rs.getDouble("latitude"),
                rs.getDouble("longitude"), rs.getString("description"),
                rs.getString("tagline")));
    }
}
