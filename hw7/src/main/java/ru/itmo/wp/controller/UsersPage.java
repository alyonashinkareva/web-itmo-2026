package ru.itmo.wp.controller;

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;
import ru.itmo.wp.service.UserService;

import javax.servlet.http.HttpSession;

@Controller
public class UsersPage extends Page {
    private final UserService userService;

    public UsersPage(UserService userService) {
        this.userService = userService;
    }

    @GetMapping({"/users", "/users/all"})
    public String users(Model model) {
        model.addAttribute("users", userService.findAll());
        return "UsersPage";
    }

    @PostMapping("/users/disabled")
    public String setDisabled(@RequestParam long userId,
                              @RequestParam boolean disabled,
                              HttpSession httpSession) {
        if (!isAdmin(httpSession)) {
            setMessage(httpSession, "Access denied");
            return "redirect:/users/all";
        }

        if (!userService.setDisabled(userId, disabled)) {
            setMessage(httpSession, "No such user");
        }
        return "redirect:/users/all";
    }
}
