package com.coffeebrew.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.Instant;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class BrewResponseDto {

    private Long id;
    private String coffeeName;
    private String brewMethod;
    private Double coffeeGrams;
    private Double waterMl;
    private Integer brewTime;
    private String grindSize;
    private Integer rating;
    private String notes;
    private Instant createdAt;
    private Instant updatedAt;
}
