import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { CourseService } from '../services/course.service';

interface Course { id?: number; title: string; genre?: string; platform?: string; studio?: string; releaseYear?: number; price?: number; stock?: number; rating?: number; imageUrl?: string; description?: string }

@Component({
  selector: 'app-course-form',
  templateUrl: './course-form.component.html'
})
export class CourseFormComponent implements OnInit {
  courses: Course[] = [];
  editing: boolean = false;
  model: Course = { title: '', genre: '', platform: '', studio: '', releaseYear: new Date().getFullYear(), price: 0, stock: 0, rating: 0, imageUrl: '', description: '' };
  alertMessage: string | null = null;
  alertType: 'success' | 'danger' = 'success';

  constructor(private service: CourseService) {}

  ngOnInit(): void {
    this.load();
  }

  load() {
    this.service.list().subscribe(res => this.courses = res);
  }

  submit(form: NgForm) {
    if (form.invalid) return;
    if (this.editing && this.model.id) {
      this.service.update(this.model.id, this.model).subscribe({
        next: () => { this.alert('Juego actualizado', 'success'); this.reset(form); this.load(); },
        error: () => this.alert('Error al actualizar', 'danger')
      });
    } else {
      this.service.create(this.model).subscribe({
        next: () => { this.alert('Juego creado', 'success'); this.reset(form); this.load(); },
        error: () => this.alert('Error al crear', 'danger')
      });
    }
  }

  edit(c: Course) {
    this.editing = true;
    this.model = { ...c };
  }

  confirmDelete(c: Course) {
    if (!confirm('¿Eliminar curso?')) return;
    if (!c.id) return;
    this.service.delete(c.id).subscribe({
      next: () => { this.alert('Juego eliminado', 'success'); this.load(); },
      error: () => this.alert('Error al eliminar', 'danger')
    });
  }

  reset(form?: NgForm) {
    this.editing = false;
    this.model = { title: '', genre: '', platform: '', studio: '', releaseYear: new Date().getFullYear(), price: 0, stock: 0, rating: 0, imageUrl: '', description: '' };
    form?.resetForm();
  }

  alert(msg: string, type: 'success' | 'danger') {
    this.alertMessage = msg; this.alertType = type;
    setTimeout(() => this.alertMessage = null, 3000);
  }
}
