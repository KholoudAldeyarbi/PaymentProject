import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';  
import { environment } from '../../environments/environment';
import { PaymentDetail } from './payment-detail.module';
import { NgForm } from '@angular/forms';


@Injectable({
  providedIn: 'root'
})
export class PaymentDetailService {
  url: string = environment.apiBaseUrl + '/PaymentDetail'
  list: PaymentDetail[] = [];
   formData: PaymentDetail = new PaymentDetail()
  formSubmitted: boolean = false;
  constructor(private http: HttpClient) { }

    refreshList() {
  //  this.http.get(this.url)
     this.http.get<PaymentDetail[]>(this.url)
      .subscribe({
        next: res => {
          this.list = res as PaymentDetail[]
        },
        error: err => { console.log(err) }
      })
  }
postPaymentDetail(data: PaymentDetail) {
  return this.http.post<PaymentDetail>(this.url, data);
}
putPaymentDetail(data: PaymentDetail) {
  return this.http.put<PaymentDetail>(this.url + '/' + data.id, data);
}


  deletePaymentDetail(id: number) {
    return this.http.delete(this.url + '/' + id)
  }


  resetForm(form: NgForm) {
    form.form.reset()
    this.formData = new PaymentDetail()
    this.formSubmitted = false
  }

  

}
