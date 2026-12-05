package ru.itmo.wp.service;

import org.springframework.stereotype.Service;
import ru.itmo.wp.domain.Post;
import ru.itmo.wp.domain.User;
import ru.itmo.wp.form.PostForm;
import ru.itmo.wp.repository.PostRepository;

import java.util.List;

@Service
public class PostService {
    private final PostRepository postRepository;

    public PostService(PostRepository postRepository) {
        this.postRepository = postRepository;
    }

    public List<Post> findAll() {
        return postRepository.findAllByOrderByCreationTimeDescIdDesc();
    }

    public Post create(User user, PostForm form) {
        Post post = new Post();
        post.setUser(user);
        post.setTitle(form.getTitle().trim());
        post.setText(form.getText());
        return postRepository.save(post);
    }
}
