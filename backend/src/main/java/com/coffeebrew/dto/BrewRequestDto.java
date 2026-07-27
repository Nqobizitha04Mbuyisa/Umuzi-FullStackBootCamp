package com.coffeebrew.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

/**
 * Payload used for creating or updating a brew.
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class BrewRequestDto {

    @NotBlank(message = "coffeeName is required")
    @Size(max = 120, message = "coffeeName must be 120 characters or fewer")
    private String coffeeName;

    @NotBlank(message = "brewMethod is required")
    @Size(max = 60, message = "brewMethod must be 60 characters or fewer")
    private String brewMethod;

    @NotNull(message = "coffeeGrams is required")
    @Positive(message = "coffeeGrams must be positive")
    private Double coffeeGrams;

    @NotNull(message = "waterMl is required")
    @Positive(message = "waterMl must be positive")
    private Double waterMl;

    @NotNull(message = "brewTime is required")
    @Positive(message = "brewTime must be positive")
    private Integer brewTime;

    @NotBlank(message = "grindSize is required")
    @Size(max = 40, message = "grindSize must be 40 characters or fewer")
    private String grindSize;

    @NotNull(message = "rating is required")
    @Min(value = 1, message = "rating must be between 1 and 5")
    @Max(value = 5, message = "rating must be between 1 and 5")
    private Integer rating;

    @Size(max = 1000, message = "notes must be 1000 characters or fewer")
    private String notes;
}
