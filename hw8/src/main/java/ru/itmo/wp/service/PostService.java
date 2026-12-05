package ru.itmo.wp.service;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.http.HttpStatus;
import ru.itmo.wp.domain.Comment;
import ru.itmo.wp.domain.Post;
import ru.itmo.wp.domain.Tag;
import ru.itmo.wp.domain.User;
import ru.itmo.wp.repository.CommentRepository;
import ru.itmo.wp.repository.PostRepository;
import ru.itmo.wp.repository.TagRepository;

import java.util.LinkedHashSet;
import java.util.List;
import java.util.Set;

@Service
public class PostService {
    private final PostRepository postRepository;
    private final TagRepository tagRepository;
    private final CommentRepository commentRepository;

    public PostService(PostRepository postRepository, TagRepository tagRepository,
                       CommentRepository commentRepository) {
        this.postRepository = postRepository;
        this.tagRepository = tagRepository;
        this.commentRepository = commentRepository;
    }

    public List<Post> findAll() {
        return postRepository.findAllByOrderByCreationTimeDesc();
    }

    public Post findById(long id) {
        return postRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));
    }

    @Transactional
    public Post publish(User user, Post post) {
        Set<Tag> tags = new LinkedHashSet<>();
        if (post.getTagsInput() != null && !post.getTagsInput().trim().isEmpty()) {
            for (String name : post.getTagsInput().trim().split("\\s+")) {
                tags.add(tagRepository.findByName(name).orElseGet(() -> tagRepository.save(new Tag(name))));
            }
        }
        post.setTags(tags);
        post.setUser(user);
        return postRepository.save(post);
    }

    @Transactional
    public void addComment(long postId, User user, String text) {
        Comment comment = new Comment();
        comment.setPost(findById(postId));
        comment.setUser(user);
        comment.setText(text);
        commentRepository.save(comment);
    }
}
