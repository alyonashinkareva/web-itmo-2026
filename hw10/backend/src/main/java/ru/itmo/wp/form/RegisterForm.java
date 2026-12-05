package ru.itmo.wp.form;

import javax.validation.constraints.NotBlank;
import javax.validation.constraints.NotEmpty;
import javax.validation.constraints.Pattern;
import javax.validation.constraints.Size;

public class RegisterForm {
    @NotBlank(message = "Login is required")
    @Pattern(regexp = "[a-z]{3,16}", message = "Login must contain 3 to 16 lowercase Latin letters")
    private String login;

    @NotBlank(message = "Name is required")
    @Size(max = 32, message = "Name must contain at most 32 characters")
    private String name;

    @NotEmpty(message = "Password is required")
    @Size(max = 60, message = "Password must contain at most 60 characters")
    private String password;

    public String getLogin() {
        return login;
    }

    public void setLogin(String login) {
        this.login = login;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name == null ? null : name.trim();
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }
}
