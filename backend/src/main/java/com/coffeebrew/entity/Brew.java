package com.coffeebrew.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.PrePersist;
import jakarta.persistence.PreUpdate;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.Instant;

/**
 * JPA entity representing a single coffee brew log entry.
 */
@Entity
@Table(name = "brews")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Brew {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "coffee_name", nullable = false, length = 120)
    private String coffeeName;

    @Column(name = "brew_method", nullable = false, length = 60)
    private String brewMethod;

    @Column(name = "coffee_grams", nullable = false)
    private Double coffeeGrams;

    @Column(name = "water_ml", nullable = false)
    private Double waterMl;

    /** Brew time in seconds. */
    @Column(name = "brew_time", nullable = false)
    private Integer brewTime;

    @Column(name = "grind_size", nullable = false, length = 40)
    private String grindSize;

    @Column(name = "rating", nullable = false)
    private Integer rating;

    @Column(name = "notes", length = 1000)
    private String notes;

    @Column(name = "created_at", nullable = false, updatable = false)
    private Instant createdAt;

    @Column(name = "updated_at", nullable = false)
    private Instant updatedAt;

    @PrePersist
    void onCreate() {
        Instant now = Instant.now();
        this.createdAt = now;
        this.updatedAt = now;
    }

    @PreUpdate
    void onUpdate() {
        this.updatedAt = Instant.now();
    }
}
