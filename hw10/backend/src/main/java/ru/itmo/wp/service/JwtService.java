package ru.itmo.wp.service;

import com.auth0.jwt.JWT;
import com.auth0.jwt.JWTVerifier;
import com.auth0.jwt.algorithms.Algorithm;
import com.auth0.jwt.exceptions.JWTVerificationException;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import ru.itmo.wp.domain.User;

import java.security.SecureRandom;
import java.util.Base64;

@Service
public class JwtService {
    private final Algorithm algorithm;
    private final JWTVerifier verifier;
    private final UserService userService;

    public JwtService(UserService userService, @Value("${JWT_SECRET:}") String secret) {
        this.userService = userService;
        if (secret.isEmpty()) {
            byte[] generatedSecret = new byte[32];
            new SecureRandom().nextBytes(generatedSecret);
            secret = Base64.getEncoder().encodeToString(generatedSecret);
        }
        algorithm = Algorithm.HMAC256(secret);
        verifier = JWT.require(algorithm).build();
    }

    public String create(User user) {
        return JWT.create().withClaim("userId", user.getId()).sign(algorithm);
    }

    public User find(String jwt) {
        if (jwt == null || jwt.isEmpty()) {
            return null;
        }
        try {
            return userService.findById(verifier.verify(jwt).getClaim("userId").asLong());
        } catch (JWTVerificationException exception) {
            return null;
        }
    }

    public User requireUser(String authorization) {
        User user = authorization != null && authorization.startsWith("Bearer ")
                ? find(authorization.substring(7)) : null;
        if (user == null) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Please sign in");
        }
        return user;
    }
}
