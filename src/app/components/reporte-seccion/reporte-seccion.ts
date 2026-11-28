import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatToolbarModule } from '@angular/material/toolbar';
import { ChartConfiguration, ChartOptions } from 'chart.js';
import { BaseChartDirective } from 'ng2-charts';
import Swal from 'sweetalert2';
import { SeccionService } from '../../services/seccion-service';
import { MenuComponent } from '../../menu/menu.component';

@Component({
  selector: 'app-reporte-seccion',
  standalone: true,
  imports: [CommonModule, MatToolbarModule, MatCardModule, BaseChartDirective, MenuComponent],
  templateUrl: './reporte-seccion.html',
  styleUrl: './reporte-seccion.css',
})
export class ReporteSeccion implements OnInit {
  private service = inject(SeccionService);

  barData: ChartConfiguration<'bar'>['data'] = { labels: [], datasets: [{
    data: [], label: 'Secciones por curso',
    backgroundColor: 'rgba(54, 162, 235, 0.75)',
  }] };

  barOptions: ChartOptions<'bar'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { position: 'top' }, title: { display: true, text: 'Cantidad de secciones por curso' } },
    scales: { y: { beginAtZero: true, ticks: { stepSize: 1 } } },
  };

  ngOnInit(): void {
    this.service.cantidadPorCurso().subscribe({
      next: data => {
        this.barData.labels = data.map(x => x.curso);
        this.barData.datasets[0].data = data.map(x => x.cantidad);
      },
      error: () => Swal.fire('Error', 'No se pudo cargar el reporte.', 'error'),
    });
  }
}
