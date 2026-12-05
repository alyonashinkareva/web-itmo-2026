package ru.itmo.wp.controller;

import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import ru.itmo.wp.domain.User;
import ru.itmo.wp.exception.ValidationException;
import ru.itmo.wp.form.RegisterForm;
import ru.itmo.wp.service.JwtService;
import ru.itmo.wp.service.UserService;

import javax.validation.Valid;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class UserController {
    private final UserService userService;
    private final JwtService jwtService;

    public UserController(UserService userService, JwtService jwtService) {
        this.userService = userService;
        this.jwtService = jwtService;
    }

    @GetMapping("/users")
    public List<User> getUsers(@RequestHeader(value = HttpHeaders.AUTHORIZATION, required = false) String authorization) {
        jwtService.requireUser(authorization);
        return userService.findAll();
    }

    @PostMapping("/users")
    @ResponseStatus(HttpStatus.CREATED)
    public Map<String, Object> register(@RequestBody @Valid RegisterForm form, BindingResult result) {
        if (result.hasErrors()) {
            throw new ValidationException(result);
        }
        if (!userService.isLoginVacant(form.getLogin())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "This login is already taken");
        }

        User user;
        try {
            user = userService.register(form);
        } catch (DataIntegrityViolationException exception) {
            if (!userService.isLoginVacant(form.getLogin())) {
                throw new ResponseStatusException(HttpStatus.CONFLICT, "This login is already taken");
            }
            throw exception;
        }

        Map<String, Object> response = new HashMap<>();
        response.put("user", user);
        response.put("jwt", jwtService.create(user));
        return response;
    }
}
