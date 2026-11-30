import { Component, OnInit, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Router, RouterLink } from '@angular/router';

import { ReservationService } from '../../services/reservation-service';
import { UserService } from '../../services/user-service';
import { ToastrService } from '@iqx-limited/ngx-toastr';

@Component({
  selector: 'app-reservation-list',
  imports: [RouterLink, DatePipe],
  templateUrl: './reservation-list.html'
})
export class ReservationList implements OnInit {
  reservations = signal<any[]>([]);
  userName = signal('');
  userId = signal(0);

  constructor(
    private reservationService: ReservationService,
    private userService: UserService,
    private router: Router,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    this.loadUser();
    this.loadReservations();
  }

  // "get user by id" API
  loadUser(): void {
    const id = Number(sessionStorage.getItem('userId'));

    this.userService.getUserById(id).subscribe({
      next: (user) => {
        this.userName.set(user.name);
        this.userId.set(user.id);
      },
      error: () => {
        this.userName.set('');
      }
    });
  }

  loadReservations(): void {
    this.reservationService.getAll().subscribe({
      next: (data) => {
        this.reservations.set(data);
      },
      error: () => {
        this.toastr.error('Failed to load reservations');
      }
    });
  }

  edit(id: number): void {
    this.router.navigate(['/reservation-form', id]);
  }

  delete(id: number): void {
    if (!confirm('Delete this reservation?')) {
      return;
    }

    this.reservationService.delete(id).subscribe({
      next: () => {
        this.toastr.success('Reservation deleted');
        this.loadReservations();
      },
      error: () => {
        this.toastr.error('Delete failed');
      }
    });
  }
}