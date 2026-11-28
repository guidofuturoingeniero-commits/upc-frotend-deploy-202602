import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatToolbarModule } from '@angular/material/toolbar';
import Swal from 'sweetalert2';
import { Curso } from '../../models/curso';
import { Datacatalogo } from '../../models/datacatalogo';
import { Profesor } from '../../models/profesor';
import { Seccion } from '../../models/seccion';
import { SeccionService } from '../../services/seccion-service';
import { UtilService } from '../../services/util-service';
import { MenuComponent } from '../../menu/menu.component';

@Component({
  selector: 'app-registro-seccion',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatToolbarModule, MatFormFieldModule,
    MatInputModule, MatSelectModule, MatButtonModule, MenuComponent],
  templateUrl: './registro-seccion.html',
  styleUrl: './registro-seccion.css',
})
export class RegistroSeccion implements OnInit {
  private util = inject(UtilService);
  private service = inject(SeccionService);

  cursos: Curso[] = [];
  profesores: Profesor[] = [];
  periodos: Datacatalogo[] = [];
  jornadas: Datacatalogo[] = [];

  form = new FormGroup({
    curso: new FormControl<number | null>(null, Validators.required),
    profesor: new FormControl<number | null>(null, Validators.required),
    periodo: new FormControl<number | null>(null, Validators.required),
    jornada: new FormControl<number | null>(null, Validators.required),
    aula: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.maxLength(20)] }),
    estado: new FormControl('1', { nonNullable: true, validators: [Validators.required] }),
  });

  ngOnInit(): void {
    this.util.listaCursos().subscribe(r => this.cursos = r);
    this.util.listaProfesores().subscribe(r => this.profesores = r);
    this.util.listaPeriodoAcademico().subscribe(r => this.periodos = r);
    this.util.listaJornada().subscribe(r => this.jornadas = r);
  }

  registrar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const raw = this.form.getRawValue();
    const seccion: Seccion = {
      curso: { idCurso: raw.curso as number } as Curso,
      profesor: { idProfesor: raw.profesor as number } as Profesor,
      periodo: { idDataCatalogo: raw.periodo as number } as Datacatalogo,
      jornada: { idDataCatalogo: raw.jornada as number } as Datacatalogo,
      aula: raw.aula.trim(),
      estado: raw.estado,
    };
    this.service.registrar(seccion).subscribe({
      next: () => {
        Swal.fire('Registro exitoso', 'La sección fue registrada.', 'success');
        this.form.reset({ curso: null, profesor: null, periodo: null, jornada: null, aula: '', estado: '1' });
      },
      error: () => Swal.fire('Error', 'No se pudo registrar la sección.', 'error'),
    });
  }
}
