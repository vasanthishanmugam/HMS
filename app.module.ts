import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { ComponentsComponent } from './components/components.component';
import { LoginComponent } from './components/login/login.component';
import { CarouselModule } from 'ngx-bootstrap/carousel';
import { CommonModule } from '@angular/common';
import {HttpClientModule} from '@angular/common/http';
import {MatDatepickerModule,MatExpansionModule,
  MatButtonModule, MatCardModule, MatDialogModule, MatInputModule, MatTableModule,MatRippleModule,
  MatToolbarModule, MatMenuModule,MatIconModule, MatProgressSpinnerModule,MatNativeDateModule,MatCheckboxModule,MatFormFieldModule,MatRadioModule,MatListModule,
} from '@angular/material'; 
import { FormsModule, FormGroup, FormBuilder, Validators, ReactiveFormsModule} from '@angular/forms';
// import { HttpModule } from '@angular/http';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';
import { FooterComponent } from './components/footer/footer.component';
import { HeaderComponent } from './components/header/header.component';
import { GlobalFilterComponent } from './components/global-filter/global-filter.component';
import {MatAutocompleteModule} from '@angular/material/autocomplete';
import { ServiceComponent } from './service/service.component';
import {DialogModule} from 'primeng/dialog';
@NgModule({
  declarations: [
    AppComponent,
    ComponentsComponent,
    LoginComponent,
    FooterComponent,
    HeaderComponent,
    GlobalFilterComponent    
  ],
  imports: [
    MatAutocompleteModule,
    BrowserModule,
    AppRoutingModule,
    MatFormFieldModule,
    MatToolbarModule,
    MatButtonModule, 
    MatRippleModule,
    MatExpansionModule,
    MatCardModule,
    MatInputModule,
    MatDialogModule,
    MatTableModule,
    MatMenuModule,
    DialogModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatNativeDateModule,
    MatCheckboxModule,
    FormsModule,
    ReactiveFormsModule,
    CommonModule,
    FormsModule,
    ReactiveFormsModule,    
    HttpClientModule, 
    MatDatepickerModule,
    // HttpModule,
    BrowserAnimationsModule,
    CarouselModule.forRoot(),
    
  ],
  
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
