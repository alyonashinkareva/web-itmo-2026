package ru.itmo.wp.controller.handler;

import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import ru.itmo.wp.exception.ValidationException;

@RestControllerAdvice
public class RestExceptionsHandler {

    @ExceptionHandler(ValidationException.class)
    public ResponseEntity<String> onValidationException(ValidationException validationException){
        return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                .contentType(MediaType.TEXT_PLAIN).body(toError(validationException));
    }

    @ExceptionHandler(ResponseStatusException.class)
    public ResponseEntity<String> onResponseStatusException(ResponseStatusException exception) {
        return ResponseEntity.status(exception.getStatus())
                .contentType(MediaType.TEXT_PLAIN).body(exception.getReason());
    }

    private String toError(ValidationException validationException) {
        if (validationException.getBindingResult().hasErrors()){
            return validationException.getBindingResult().getAllErrors().get(0).getDefaultMessage();
        }
        throw new RuntimeException("Unexpected Error");
    }

}
