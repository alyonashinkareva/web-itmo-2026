package ru.itmo.wp.controller;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.server.ResponseStatusException;
import ru.itmo.wp.domain.User;
import ru.itmo.wp.service.UserService;

import javax.servlet.http.HttpSession;

@Controller
public class UsersPage extends Page {
    private final UserService userService;

    public UsersPage(UserService userService) {
        this.userService = userService;
    }

    @GetMapping("/users")
    public String users(Model model) {
        model.addAttribute("users", userService.findAll());
        return "UsersPage";
    }

    @PostMapping("/users")
    public String updateDisabled(@RequestParam("userId") long userId,
                                 @RequestParam("disabled") boolean disabled, HttpSession session) {
        User currentUser = getUser(session);
        if (currentUser == null || !currentUser.isAdmin() || currentUser.isDisabled()) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN);
        }

        if (!userService.setDisabled(userId, disabled)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND);
        }

        return "redirect:/users";
    }
}
