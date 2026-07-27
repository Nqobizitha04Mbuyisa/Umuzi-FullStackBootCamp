package com.coffeebrew.service;

import com.coffeebrew.dto.BrewRequestDto;
import com.coffeebrew.dto.BrewResponseDto;
import com.coffeebrew.entity.Brew;
import com.coffeebrew.exception.ResourceNotFoundException;
import com.coffeebrew.mapper.BrewMapper;
import com.coffeebrew.repository.BrewRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional
public class BrewService {

    private final BrewRepository brewRepository;
    private final BrewMapper brewMapper;

    public BrewService(BrewRepository brewRepository, BrewMapper brewMapper) {
        this.brewRepository = brewRepository;
        this.brewMapper = brewMapper;
    }

    @Transactional(readOnly = true)
    public List<BrewResponseDto> findAll(String brewMethod, String sort) {
        List<Brew> brews;
        if (brewMethod != null && !brewMethod.isBlank() && !"all".equalsIgnoreCase(brewMethod)) {
            brews = brewRepository.findAllByBrewMethodIgnoreCaseOrderByCreatedAtDesc(brewMethod);
        } else if ("oldest".equalsIgnoreCase(sort)) {
            brews = brewRepository.findAllByOrderByCreatedAtAsc();
        } else {
            brews = brewRepository.findAllByOrderByCreatedAtDesc();
        }
        if ("oldest".equalsIgnoreCase(sort) && brewMethod != null && !brewMethod.isBlank() && !"all".equalsIgnoreCase(brewMethod)) {
            brews = brews.stream().sorted((a, b) -> a.getCreatedAt().compareTo(b.getCreatedAt())).toList();
        }
        return brews.stream().map(brewMapper::toResponse).toList();
    }

    @Transactional(readOnly = true)
    public BrewResponseDto findById(Long id) {
        Brew brew = brewRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Brew with id " + id + " not found"));
        return brewMapper.toResponse(brew);
    }

    public BrewResponseDto create(BrewRequestDto dto) {
        Brew entity = brewMapper.toEntity(dto);
        Brew saved = brewRepository.save(entity);
        return brewMapper.toResponse(saved);
    }

    public BrewResponseDto update(Long id, BrewRequestDto dto) {
        Brew existing = brewRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Brew with id " + id + " not found"));
        brewMapper.updateEntity(existing, dto);
        Brew updated = brewRepository.save(existing);
        return brewMapper.toResponse(updated);
    }

    public void delete(Long id) {
        if (!brewRepository.existsById(id)) {
            throw new ResourceNotFoundException("Brew with id " + id + " not found");
        }
        brewRepository.deleteById(id);
    }
}
