package pe.edu.vallegrande.eduSmart.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import pe.edu.vallegrande.eduSmart.model.VideoGame;

public interface VideoGameRepository extends JpaRepository<VideoGame, Long> {

}
