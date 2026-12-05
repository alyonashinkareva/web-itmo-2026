package ru.itmo.wp.controller;

import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.BindingResult;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.web.bind.WebDataBinder;
import org.springframework.web.bind.annotation.*;
import ru.itmo.wp.domain.User;
import ru.itmo.wp.exception.ValidationException;
import ru.itmo.wp.form.UserCredentials;
import ru.itmo.wp.form.validator.UserCredentialsEnterValidator;
import ru.itmo.wp.service.JwtService;
import ru.itmo.wp.service.UserService;

import javax.validation.Valid;

@RestController
@RequestMapping("/api")
public class JwtController {

    private final UserService userService;
    private final JwtService jwtService;

    public JwtController(UserService userService, JwtService jwtService, UserCredentialsEnterValidator enterValidator) {
        this.userService = userService;
        this.jwtService = jwtService;
        this.enterValidator = enterValidator;
    }

    private final UserCredentialsEnterValidator enterValidator;

    @InitBinder("userCredentials")
    public void initBinder(WebDataBinder webDataBinder){
        webDataBinder.addValidators(enterValidator);
    }


    @PostMapping("/jwt")
    public ResponseEntity<String> create(@RequestBody @Valid UserCredentials userCredentials, BindingResult bindingResult){
        if (bindingResult.hasErrors()){
            throw new ValidationException(bindingResult);
        }
        User user = userService.findByLoginAndPassword(userCredentials.getLogin(), userCredentials.getPassword());
        return ResponseEntity.ok().contentType(MediaType.TEXT_PLAIN).body(jwtService.create(user));
    }

    @GetMapping("/jwt")
    public User find(@RequestParam(value = "jwt", required = false) String jwt,
                     @RequestHeader(value = HttpHeaders.AUTHORIZATION, required = false) String authorization) {
        if (authorization != null) {
            return jwtService.requireUser(authorization);
        }
        User user = jwtService.find(jwt);
        if (user == null) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Please sign in");
        }
        return user;
    }

}
