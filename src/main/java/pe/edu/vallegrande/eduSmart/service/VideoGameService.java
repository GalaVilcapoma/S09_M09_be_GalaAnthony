package pe.edu.vallegrande.eduSmart.service;

import org.springframework.stereotype.Service;
import pe.edu.vallegrande.eduSmart.model.VideoGame;
import pe.edu.vallegrande.eduSmart.repository.VideoGameRepository;

import java.util.List;
import java.util.Optional;

@Service
public class VideoGameService {

    private final VideoGameRepository repo;

    public VideoGameService(VideoGameRepository repo) {
        this.repo = repo;
    }

    public List<VideoGame> findAll() {
        return repo.findAll();
    }

    public Optional<VideoGame> findById(Long id) {
        return repo.findById(id);
    }

    public VideoGame save(VideoGame game) {
        return repo.save(game);
    }

    public void deleteById(Long id) {
        repo.deleteById(id);
    }
}
