package com.coffeebrew.mapper;

import com.coffeebrew.dto.BrewRequestDto;
import com.coffeebrew.dto.BrewResponseDto;
import com.coffeebrew.entity.Brew;
import org.springframework.stereotype.Component;

@Component
public class BrewMapper {

    public Brew toEntity(BrewRequestDto dto) {
        return Brew.builder()
                .coffeeName(dto.getCoffeeName().trim())
                .brewMethod(dto.getBrewMethod().trim())
                .coffeeGrams(dto.getCoffeeGrams())
                .waterMl(dto.getWaterMl())
                .brewTime(dto.getBrewTime())
                .grindSize(dto.getGrindSize().trim())
                .rating(dto.getRating())
                .notes(dto.getNotes() == null ? null : dto.getNotes().trim())
                .build();
    }

    public void updateEntity(Brew brew, BrewRequestDto dto) {
        brew.setCoffeeName(dto.getCoffeeName().trim());
        brew.setBrewMethod(dto.getBrewMethod().trim());
        brew.setCoffeeGrams(dto.getCoffeeGrams());
        brew.setWaterMl(dto.getWaterMl());
        brew.setBrewTime(dto.getBrewTime());
        brew.setGrindSize(dto.getGrindSize().trim());
        brew.setRating(dto.getRating());
        brew.setNotes(dto.getNotes() == null ? null : dto.getNotes().trim());
    }

    public BrewResponseDto toResponse(Brew brew) {
        return BrewResponseDto.builder()
                .id(brew.getId())
                .coffeeName(brew.getCoffeeName())
                .brewMethod(brew.getBrewMethod())
                .coffeeGrams(brew.getCoffeeGrams())
                .waterMl(brew.getWaterMl())
                .brewTime(brew.getBrewTime())
                .grindSize(brew.getGrindSize())
                .rating(brew.getRating())
                .notes(brew.getNotes())
                .createdAt(brew.getCreatedAt())
                .updatedAt(brew.getUpdatedAt())
                .build();
    }
}
