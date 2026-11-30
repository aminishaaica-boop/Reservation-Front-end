import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ReservationService } from '../../../services/reservation-service';
import { ToastrService } from '@iqx-limited/ngx-toastr';

@Component({
  selector: 'app-reservation-form',
  imports: [ReactiveFormsModule],
  templateUrl: './reservation-form.html'
})
export class ReservationForm implements OnInit {
  reservationForm: FormGroup;
  submitted = false;
  isEditMode = false;
  reservationId = 0;

  constructor(
    private fb: FormBuilder,
    private service: ReservationService,
    private route: ActivatedRoute,
    private router: Router,
    private toastr: ToastrService
  ) {
    // reactive form model
    this.reservationForm = this.fb.group({
      name: ['', Validators.required],
      roomNumber: ['', [Validators.required, Validators.min(1)]],
      checkInTime: ['', Validators.required],
      checkOutTime: ['', Validators.required]
    });
  }

  get f() {
    return this.reservationForm.controls;
  }

  ngOnInit(): void {
    // URL /reservation-form/5 has an id: edit mode
    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.isEditMode = true;
      this.reservationId = Number(id);

      this.service.getById(this.reservationId).subscribe({
        next: (data) => {
          this.reservationForm.patchValue({
            name: data.name,
            roomNumber: data.roomNumber,
            checkInTime: data.checkInTime.substring(0, 16),     // yyyy-MM-ddTHH:mm
            checkOutTime: data.checkOutTime.substring(0, 16)
          });
        },
        error: () => {
          this.toastr.error('Reservation not found');
          this.router.navigate(['/dashboard']);
        }
      });
    }
  }

  onSubmit(): void {
    this.submitted = true;

    if (this.reservationForm.invalid) {
      return;
    }

    if (this.reservationForm.value.checkOutTime <= this.reservationForm.value.checkInTime) {
      this.toastr.error('Check-out must be after check-in');
      return;
    }

    if (this.isEditMode) {
      this.service.update(this.reservationId, this.reservationForm.value).subscribe({
        next: () => {
          this.toastr.success('Reservation updated');
          this.router.navigate(['/dashboard']);
        },
        error: () => {
          this.toastr.error('Update failed');
        }
      });
    } else {
      this.service.add(this.reservationForm.value).subscribe({
        next: () => {
          this.toastr.success('Reservation added');
          this.router.navigate(['/dashboard']);
        },
        error: () => {
          this.toastr.error('Add failed');
        }
      });
    }
  }

  cancel(): void {
    this.router.navigate(['/dashboard']);
  }
}