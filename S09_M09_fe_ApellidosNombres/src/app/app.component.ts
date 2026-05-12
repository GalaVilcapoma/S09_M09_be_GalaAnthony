import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  template: `
  <div class="container py-4">
    <header class="app-header">
      <h1>🎮 GAMEZONE MANAGER</h1>
      <nav class="nav-bar">
        <a href="#" class="nav-link active">Dashboard</a>
        <a href="#" class="nav-link">Juegos</a>
        <a href="#" class="nav-link">Acerca</a>
      </nav>
    </header>
    <section class="dashboard">
      <app-course-form></app-course-form>
    </section>
  </div>
  `
})
export class AppComponent { }
