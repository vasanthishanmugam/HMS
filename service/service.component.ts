import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable, EventEmitter, ErrorHandler } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import "rxjs/Rx";
import { Data } from '../../../node_modules/@angular/router';
import { environment } from 'src/environments/environment';
import { shareReplay } from 'rxjs/operators';
const httpOptions = {
  headers: new HttpHeaders({ 'Content-Type': 'application/json' })
};

// import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})


export class ServiceComponent {
  loginUrl: string;
  baseUrl: string;
  constructor(private http: HttpClient) { }


  loginAuth(val) {
    this.baseUrl = environment.loginEndPoint;
    return this.http.post(this.baseUrl, val, httpOptions)
      .map((res: Response) => res)
      .catch((error: any) => Observable.throw(error || 'Server error'));
  }
  k2SearchResults(val) {
    this.baseUrl = environment.apiEndpoint + '/k2/tntShipmentDetails?awbNumbers=';
    console.log("val" + val);
    return this.http.get(this.baseUrl + val, httpOptions)
      .map((res: Response) => res)
      .catch((error: any) => Observable.throw(error || 'Server error'));
  }

  flightDetails(val) {
    this.baseUrl = environment.apiEndpoint + '/ediSummaryView/flightNumbersByDepartDate?departDate=';
    return this.http.get(this.baseUrl + val, httpOptions)
      .map((res: Response) => res)
      .catch((error: any) => Observable.throw(error || 'Server error'));
  }
  k2SaveAll(val) {
    this.baseUrl = environment.apiEndpoint + '/k2/addUpdateshipment';
    return this.http.post(this.baseUrl, val, httpOptions)
      .map((res: Response) => res)
      .catch((error: any) => Observable.throw(error || 'Server error'));
  }

  ctSearchResult(val) {
    this.baseUrl = environment.apiEndpoint + '/k2/chineseDescription?departDate=';
    console.log("val" + val);
    return this.http.get(this.baseUrl + val, httpOptions)
      .map((res: Response) => res)
      .catch((error: any) => Observable.throw(error || 'Server error'));
  }
  ctSaveAll(val) {
    this.baseUrl = environment.apiEndpoint + '/k2/putChineseDescription';
    return this.http.put(this.baseUrl, val, httpOptions)
      .map((res: Response) => res)
      .catch((error: any) => Observable.throw(error || 'Server error'));
  }

}
