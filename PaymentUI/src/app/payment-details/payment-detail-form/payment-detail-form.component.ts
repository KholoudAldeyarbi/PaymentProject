import { Component } from '@angular/core';
import { PaymentDetailService } from '../../shared/payment-detail.service';
import { ToastrService } from 'ngx-toastr';
import { NgForm } from '@angular/forms';
import { PaymentDetail } from '../../shared/payment-detail.module';
import { PaymentDetailsComponent } from '../payment-details.component';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-payment-detail-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './payment-detail-form.component.html',
  styleUrl: './payment-detail-form.component.scss'
})
export class PaymentDetailFormComponent {
 constructor(public service: PaymentDetailService, private toastr: ToastrService) {
  }

  onSubmit(form: NgForm) {
    this.service.formSubmitted = true
    if (form.valid) {
      if (this.service.formData.id == 0)
        this.insertRecord(form)
      else
        this.updateRecord(form)
    }

  }
 


insertRecord(form: NgForm) {
  this.service.postPaymentDetail(this.service.formData)
    .subscribe({
      next: () => {
        this.service.refreshList();
        this.service.resetForm(form);
        this.toastr.success('Inserted successfully');
      }
    });
}


updateRecord(form: NgForm) {
  this.service.putPaymentDetail(this.service.formData)
    .subscribe({
      next: () => {
        this.service.refreshList();
        this.service.resetForm(form);
        this.toastr.info('Updated successfully');
      }
    });
}






}