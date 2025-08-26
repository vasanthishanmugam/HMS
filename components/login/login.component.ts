import { Component, OnInit } from '@angular/core';
import {Router} from '@angular/router';
import { FormGroup, FormControl, Validators, FormBuilder } from '@angular/forms';
import { Location } from '@angular/common';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from 'src/environments/environment';



@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {

  message: string;
  loginForm: FormGroup;
  username: string;
  password: string;
  rememberme : any;
  IsChecked : boolean = false;
  marked : boolean = false;
  public loginResponse : any;
  public loginService :any;
  public errorMsg : boolean = false;
  hide = true;
  constructor(private fb: FormBuilder,private location: Location,private router: Router,private http : HttpClient) { 

  }
  public loginUrl: string = environment.loginEndPoint;
  ngOnInit() {
    this.loginForm = new FormGroup({
      username: new FormControl('', [Validators.required]),     
      password: new FormControl('', [Validators.required])
    });

  }
  public hasError = (controlName: string, errorName: string) =>{
      return this.loginForm.controls[controlName].hasError(errorName);
  }
  public createLogin = () => {
      console.log("login");
      if (this.loginForm.valid) {
        //this.executeLogin(loginValue);
        this.executeLogin();
      }
  }
  private executeLogin = () => {
    this.router.navigate(['global-filter']);                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           

    //console.log(loginValue);
    let loginUser: LoginComponentCreation = {
      username: this.loginForm.get('username').value,     
      password: this.loginForm.get('password').value
      // rememberme: this.loginForm.get('rememberme').value
      
    }
             
    const headers = new HttpHeaders().set('Content-Type', 'multipart/form-data');
    this.http.post(this.loginUrl,"_op=sm2&_username="+ loginUser.username +"&_password="+ loginUser.password +"&_selectedApp=CUS"+"&_app=CUS",
    {headers, responseType: 'text' as 'json' }).subscribe((res : any) =>{            
          console.log('Login Response ', res);
          this.loginResponse = res;  
          
         if(this.loginResponse.includes('ok|CUST') || this.loginResponse.includes('ok|FDX')) {     
          this.errorMsg = false;
         // if(this.marked){
           
            sessionStorage.setItem('username', loginUser.username);
            sessionStorage.setItem('password', loginUser.password);
            sessionStorage.setItem('role', this.loginResponse);
         // }                   
             this.router.navigate(['global-filter']);     
          }            
          else if(this.loginResponse === 'fail|NOACCT' || this.loginResponse === 'fail|LDAP'){                
              // this.errorMsg = 'Sorry! No Account Found';
              this.errorMsg = true;
              console.log(this.errorMsg);
          }            
          else{      
            this.errorMsg = true;          
            // this.errorMsg = 'Sorry! No Account Found';
           
          } 
      },
      (error => {
        //temporary as well
        console.error(error);
        this.location.back();
      })
    )
  }
  

}
export interface LoginComponentCreation {
  username: any;   
  password: any;
  // rememberme : any
}
export class LoginStorageData {
  public static REMEMBER_ME_CHECKBOX: string = 'REMEMBER_ME_CHECKBOX';
  public static USERNAME: string = 'USERNAME';
  public static PASSWORD: string = 'PASSWORD';
  public static ROLE: string = 'ROLE';
};