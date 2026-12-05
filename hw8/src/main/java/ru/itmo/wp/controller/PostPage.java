package ru.itmo.wp.controller;

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;
import ru.itmo.wp.security.Guest;
import ru.itmo.wp.service.PostService;

import javax.servlet.http.HttpSession;

@Controller
public class PostPage extends Page {
    private final PostService postService;

    public PostPage(PostService postService) {
        this.postService = postService;
    }

    @Guest
    @GetMapping("/post/{id}")
    public String post(@PathVariable long id, Model model) {
        model.addAttribute("post", postService.findById(id));
        return "PostPage";
    }

    @PostMapping("/post/{id}")
    public String addComment(@PathVariable long id, @RequestParam(defaultValue = "") String text,
                             HttpSession session, RedirectAttributes redirectAttributes) {
        if (text.trim().isEmpty()) {
            redirectAttributes.addFlashAttribute("commentError", "Comment must not be empty");
            redirectAttributes.addFlashAttribute("commentText", text);
        } else {
            postService.addComment(id, getUser(session), text.trim());
        }
        return "redirect:/post/" + id;
    }
}
