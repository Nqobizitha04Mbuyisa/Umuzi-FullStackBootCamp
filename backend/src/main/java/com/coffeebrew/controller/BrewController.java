package com.coffeebrew.controller;

import com.coffeebrew.dto.BrewRequestDto;
import com.coffeebrew.dto.BrewResponseDto;
import com.coffeebrew.service.BrewService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.net.URI;
import java.util.List;

@RestController
@RequestMapping("/api/brews")
public class BrewController {

    private final BrewService brewService;

    public BrewController(BrewService brewService) {
        this.brewService = brewService;
    }

    @GetMapping
    public ResponseEntity<List<BrewResponseDto>> list(
            @RequestParam(value = "brewMethod", required = false) String brewMethod,
            @RequestParam(value = "sort", required = false, defaultValue = "newest") String sort) {
        return ResponseEntity.ok(brewService.findAll(brewMethod, sort));
    }

    @GetMapping("/{id}")
    public ResponseEntity<BrewResponseDto> getOne(@PathVariable Long id) {
        return ResponseEntity.ok(brewService.findById(id));
    }

    @PostMapping
    public ResponseEntity<BrewResponseDto> create(@Valid @RequestBody BrewRequestDto request) {
        BrewResponseDto created = brewService.create(request);
        return ResponseEntity
                .created(URI.create("/api/brews/" + created.getId()))
                .body(created);
    }

    @PutMapping("/{id}")
    public ResponseEntity<BrewResponseDto> update(@PathVariable Long id,
                                                  @Valid @RequestBody BrewRequestDto request) {
        return ResponseEntity.ok(brewService.update(id, request));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        brewService.delete(id);
        return ResponseEntity.status(HttpStatus.NO_CONTENT).build();
    }
}
