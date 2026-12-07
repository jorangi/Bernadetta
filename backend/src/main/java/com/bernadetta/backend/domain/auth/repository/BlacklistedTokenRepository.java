package com.bernadetta.backend.domain.auth.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.bernadetta.backend.domain.auth.entity.BlacklistedToken;

public interface BlacklistedTokenRepository extends JpaRepository<BlacklistedToken, Long> {
    boolean existsByToken(String token);
}