package com.school.transport.service;
import com.school.transport.dto.request.LoginRequest;
import com.school.transport.dto.request.RegisterRequest;
import com.school.transport.dto.response.JwtResponse;
import com.school.transport.entity.User;
import com.school.transport.enums.Role;
import com.school.transport.repository.UserRepository;
import com.school.transport.security.JwtTokenProvider;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.*;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthService {
    private final AuthenticationManager authenticationManager;
    private final UserRepository userRepository;
    private final JwtTokenProvider jwtTokenProvider;
    private final PasswordEncoder passwordEncoder;
    
    public JwtResponse login(LoginRequest request) {
        Authentication authentication = authenticationManager.authenticate(
            new UsernamePasswordAuthenticationToken(request.getUsername(), request.getPassword())
        );
        User user = userRepository.findByUsername(request.getUsername()).orElseThrow();
        String jwt = jwtTokenProvider.generateToken(authentication);
        return JwtResponse.builder()
            .accessToken(jwt)
            .tokenType("Bearer")
            .username(user.getUsername())
            .role(user.getRole().name())
            .build();
    }

    public void register(RegisterRequest request) {
        if (userRepository.existsByUsername(request.getUsername())) {
            throw new RuntimeException("Username already exists");
        }
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email already exists");
        }
        
        User user = User.builder()
            .username(request.getUsername())
            .email(request.getEmail())
            .passwordHash(passwordEncoder.encode(request.getPassword()))
            .role(Role.valueOf(request.getRole().toUpperCase()))
            .isActive(true)
            .build();
        
        userRepository.save(user);
    }
}
