import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatTableModule } from '@angular/material/table';
import { MatToolbarModule } from '@angular/material/toolbar';
import Swal from 'sweetalert2';
import { Curso } from '../../models/curso';
import { Datacatalogo } from '../../models/datacatalogo';
import { Seccion } from '../../models/seccion';
import { SeccionService } from '../../services/seccion-service';
import { UtilService } from '../../services/util-service';
import { MenuComponent } from '../../menu/menu.component';
import { MatCardModule } from '@angular/material/card';
import { ChartConfiguration, ChartOptions } from 'chart.js';
import { BaseChartDirective } from 'ng2-charts';

@Component({
  selector: 'app-consulta-seccion',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatToolbarModule, MatFormFieldModule,
    MatSelectModule, MatButtonModule, MatTableModule, MenuComponent, MatCardModule, BaseChartDirective],
  templateUrl: './consulta-seccion.html',
  styleUrl: './consulta-seccion.css',
})
export class ConsultaSeccion implements OnInit {
  private util = inject(UtilService);
  private service = inject(SeccionService);

  cursos: Curso[] = [];
  periodos: Datacatalogo[] = [];
  secciones: Seccion[] = [];
  displayedColumns = ['id', 'curso', 'profesor', 'periodo', 'jornada', 'aula', 'estado'];

  pieData: ChartConfiguration<'pie'>['data'] = {
    labels: [],
    datasets: [{ data: [], label: 'Secciones por curso' }],
  };

  pieOptions: ChartOptions<'pie'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'right' },
      title: { display: true, text: 'Secciones por curso' },
    },
  };

  form = new FormGroup({
    curso: new FormControl<number | null>(-1),
    periodo: new FormControl<number | null>(-1),
  });

  ngOnInit(): void {
    this.util.listaCursos().subscribe(r => this.cursos = r);
    this.util.listaPeriodoAcademico().subscribe(r => this.periodos = r);
    this.buscar();
  }

  buscar(): void {
    const raw = this.form.getRawValue();
    this.service.consulta(raw.curso ?? -1, raw.periodo ?? -1).subscribe({
      next: r => {
        this.secciones = r;
        const cantidades = new Map<string, number>();
        r.forEach(seccion => {
          const curso = seccion.curso?.nombre ?? 'Sin curso';
          cantidades.set(curso, (cantidades.get(curso) ?? 0) + 1);
        });
        this.pieData = {
          labels: Array.from(cantidades.keys()),
          datasets: [{
            data: Array.from(cantidades.values()),
            label: 'Secciones por curso',
            backgroundColor: [
              '#4e79a7', '#f28e2b', '#e15759', '#76b7b2',
              '#59a14f', '#edc949', '#af7aa1', '#ff9da7',
            ],
          }],
        };
      },
      error: () => Swal.fire('Error', 'No se pudo consultar las secciones.', 'error'),
    });
  }

  limpiar(): void {
    this.form.reset({ curso: -1, periodo: -1 });
    this.buscar();
  }
}
