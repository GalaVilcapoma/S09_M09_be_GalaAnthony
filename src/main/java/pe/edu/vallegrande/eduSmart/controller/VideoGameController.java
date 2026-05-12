package pe.edu.vallegrande.eduSmart.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import pe.edu.vallegrande.eduSmart.model.VideoGame;
import pe.edu.vallegrande.eduSmart.service.VideoGameService;

import jakarta.validation.Valid;
import java.util.List;

@RestController
@RequestMapping("/api/games")
@CrossOrigin(origins = "http://localhost:4200")
public class VideoGameController {

    private final VideoGameService service;

    public VideoGameController(VideoGameService service) {
        this.service = service;
    }

    @GetMapping
    public List<VideoGame> list() {
        return service.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<VideoGame> get(@PathVariable Long id) {
        return service.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<VideoGame> create(@Valid @RequestBody VideoGame game) {
        VideoGame saved = service.save(game);
        return new ResponseEntity<>(saved, HttpStatus.CREATED);
    }

    @PutMapping("/{id}")
    public ResponseEntity<VideoGame> update(@PathVariable Long id, @Valid @RequestBody VideoGame game) {
        return service.findById(id).map(existing -> {
            game.setId(existing.getId());
            VideoGame updated = service.save(game);
            return ResponseEntity.ok(updated);
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        return service.findById(id).map(existing -> {
            service.deleteById(id);
            return new ResponseEntity<Void>(HttpStatus.NO_CONTENT);
        }).orElse(ResponseEntity.notFound().build());
    }
}
