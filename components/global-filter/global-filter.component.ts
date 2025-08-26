import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators, FormBuilder } from '@angular/forms';
import {Router} from '@angular/router';
import { map, filter, startWith } from 'rxjs/operators';
import { BehaviorSubject, Observable } from 'rxjs';
import { ServiceComponent } from '../../service/service.component';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-global-filter',
  templateUrl: './global-filter.component.html',
  styleUrls: ['./global-filter.component.scss']
})
export class GlobalFilterComponent implements OnInit {
  showK2 : boolean = false;
  showglobalSlider : boolean = true;
  message: string;
  slidIdx: number = 1;
  newDate:any;
  sliderImgK2023 :boolean = false;
  sliderK2Table : boolean = true;
  isDisabled : boolean = true;
  truckNum:any;
  success : any;
  errorMsg1:any;
  myInterval1 = 0;
  username:any;
  myInterval = 2000;
  activeSlideIndex = 0;
  selectedDate: any = {start_time: new Date() };  
  ctTableResp :any;
  errorMsg  :string;
  title = 'materialApp';
  k2Form: FormGroup;
  ctForm: FormGroup;
  gFForm: FormGroup;
  optionValue:any;
  error:any;
  uptAwbNumbers:any;
  awbValue:any;
  editField: string;
  flightNumbers: any[];
  dateBasedFlightArray : any[]  
  ediType: any;
  tableResp:any;
  date: any; 
  progressBar: boolean = false;
  editType1; any;
  icon: boolean = false;
  interMsg: boolean = true;
  clrMsg: boolean = true;
  errorDate: string;

  //collapse function
  click(){
    this.icon = !this.icon;
    var element = document.getElementById("togglecontainer");
    var collapse = document.getElementById("collapseEvent");  
    collapse.classList.toggle("change-margin"); 
    this.showglobalSlider = false;
  }
  
  //k2 Mosule Reset internal filter function
  k2Reset(){
    this.k2Form.get('option').setValue('');
    this.k2Form.get('awbnumber').setValue('');
    this.k2Form.get('flightnumber').setValue('');
    this.k2Form.get('flightnumber').disable();
    this.k2Form.get('awbnumber').disable();
  }

  // enble/disable k2 AWB number input
  k2EventClick(){    
    if (this.k2Form.get('option').value) {
      this.optionValue = this.k2Form.get('option').value;     
      this.k2Form.get('awbnumber').enable();
    }else{
      this.k2Form.get('awbnumber').disable();
    }
    
  }

  // enble/disable k2 flight input  
  awbClick(){
    if (this.k2Form.get('awbnumber').value) {
      this.awbValue = this.k2Form.get('awbnumber').value;     
      this.k2Form.get('flightnumber').enable();
    }else{
      this.k2Form.get('flightnumber').disable();
    }
  }

   // enble/disable CT flight input  
  ctEventClick(){    
    if (this.ctForm.get('option1').value) {
      this.optionValue = this.ctForm.get('option1').value;     
      this.ctForm.get('flightnumber1').enable();
    }else{
      this.ctForm.get('flightnumber1').disable();
    }
    
  }

  // k2 Module Submit form
  public k2Submit(){
    this.interMsg = true;
    this.clrMsg = false;

    this.progressBar = true;
    let awbnumber = this.k2Form.get('awbnumber').value;
    this.hmsService.k2SearchResults(awbnumber)
      .subscribe(resp => {
      this.progressBar = false;   
      if(resp['apiResponse'] == 'null or_empty_response'){      
            this.errorMsg = "There is no Data available";
      }
      else{
      this.tableResp = resp['apiResponse'];       
      this.errorMsg = '';
      }     
      },
      error => {
      this.error = error.errorMsg;
    })  
    this.sliderK2Table = true;
    this.sliderImgK2023 = false;
      
  }
  //  update table k2 Module description function 
  updateList(property: string, event: any) {
    const editField = event.target.textContent;
    this.tableResp[0][property] = editField;
  }
  changeValue(id: number, property: string, event: any) {
    this.editField = event.target.textContent;
  }

  // CT Module Submit form
  public ctSubmit(){
    this.interMsg = true;
    this.clrMsg = false;

    this.progressBar = true;
    let ctFlightNumber = this.ctForm.get('flightnumber1').value;
    let ctEditype = this.gFForm.get('ediTYpe').value;
    switch(ctEditype) {
      case "KIAC_INCOMING":
        this.editType1 = "0000";
        break;
      case "CANIP_INCOMING":
        this.editType1 = "0020";
        break;
      case "CTV_OUTCOMING":
        this.editType1 = "0200";
        break;       
    }
    
    this.hmsService.ctSearchResult(this.newDate+"&page=2&flightNumber="+ ctFlightNumber+"&ediType="+this.editType1+"&size=10")
      .subscribe(resp => {
        console.log(resp);
      this.progressBar = false;   
      if(resp['apiResponse'] == 'null or_empty_response'){      
            this.errorMsg1 = "There is no Data available";
      }
      else{
      this.ctTableResp = resp['apiResponse'];       
      this.errorMsg = '';
      }     
      },
      error => {
      this.error = error.errorMsg;
    })  
    this.sliderK2Table = true;
    this.sliderImgK2023 = false;
      
  }
  //  update table CT Module description function 
  ctUpdateList(property: string, event: any) {
    const editField = event.target.textContent;
    this.ctTableResp[0][property] = editField;
  }
  ctChangeValue(id: number, property: string, event: any) {
    this.editField = event.target.textContent;
  }

  // form control validation
   myControl = new FormControl();
   constructor(private router: Router,private hmsService: ServiceComponent){
    this.k2Form = new FormGroup({
      option: new FormControl('', [Validators.required]),     
      awbnumber: new FormControl({value: "", disabled: true},[Validators.required]),
      flightnumber: new FormControl({value: "", disabled: true}, [Validators.required])
    });
    this.ctForm = new FormGroup({
      option1: new FormControl('', [Validators.required]), 
      flightnumber1: new FormControl({value: "", disabled: true}, [Validators.required])
    });
    
    this.gFForm = new FormGroup({
      ediTYpe : new FormControl('', [Validators.required]),     
      date: new FormControl('', [Validators.required]),          
    });
   }
   public hasError = (controlName: string, errorName: string) =>{
    return this.k2Form.controls[controlName].hasError(errorName);
  }

   // KT module save table data
  save(value: any){
    this.progressBar = true;
    console.log(value);
    console.log("value");
    this.truckNum = this.k2Form.get('flightnumber').value;
    console.log(this.truckNum + "truck num");
    switch(this.ediType) {
      case "KIAC_INCOMING":
        this.editType1 = "0000";
        break;
      case "CANIP_INCOMING":
        this.editType1 = "0020";
        break;
      case "CTV_OUTCOMING":
        this.editType1 = "0200";
        break;       
    }


   let updateTable = {      
        "ediType": this.editType1,
        "departDt":this.newDate,
        "truckNbr": this.truckNum,
        "shipments":[   
        {
          "awbNumber": value[0].awbNumber,
          "origin": value[0].origin,
          "destination": value[0].destination,
          "weight": value[0].weight,
          "pieces": value[0].pieces,
          "customsValue": value[0].customsValue,
          "description": value[0].description
        }] 
    
    }
      console.log(updateTable);
      this.hmsService.k2SaveAll(updateTable)
      .subscribe(resp => {
        this.progressBar = false;
        this.error = false;
        this.success = "Successfully Submitted";
      },
        error => {
          this.progressBar = false;   
          this.error = "Server Error";
          this.success ='';
         
      })
    }

    // CT Module save table data
       // save table data
  ctSave(value: any){
    this.progressBar = true;
    console.log(value);
    console.log("value");   
    console.log(this.truckNum + "truck num");
    // switch(this.ediType) {
    //   case "KIAC_INCOMING":
    //     this.editType1 = "0000";
    //     break;
    //   case "CANIP_INCOMING":
    //     this.editType1 = "0020";
    //     break;
    //   case "CTV_OUTCOMING":
    //     this.editType1 = "0200";
    //     break;       
    // }
   

   let updateTable1 = [   
        {
          "awbNumber": value[0].awbNumber,
          "origin": value[0].origin,
          "destination": value[0].destination,
          "weight": value[0].weight,
          "pieces": value[0].pieces,
          "customsValue": value[0].customsValue,
          "description": value[0].description
        }] 
    
    
      console.log(updateTable1);
      this.hmsService.ctSaveAll(updateTable1)
      .subscribe(resp => {
        this.progressBar = false;    
        this.error = false;   
        this.success = "Successfully Submitted";
        
      },
        error => {
          this.progressBar = false;   
          this.error = "Server Error";
          this.success ='';
         
      })
    }
   
    // get table data  
    onSubmit(val){  
      this.progressBar = true;
      let fn = [];  
      this.ediType = val.ediTYpe;
      this.date = val.date;
     
      var datePipe = new DatePipe("en-US");
      this.newDate = datePipe.transform(this.date, 'MM/dd/yyyy');
    
      this.showK2 = true;
      this.showglobalSlider = false;
      this.errorMsg = '';
      this.hmsService.flightDetails(this.newDate)
      .subscribe(flightRes => {
        this.progressBar = false;   
        if(flightRes['apiResponse'] != 'null or_empty_response'){   
            this.dateBasedFlightArray = (flightRes['apiResponse'])        
          fn = [];          
            for(var i = 0;i <= this.dateBasedFlightArray.length-1; i++){              

              if(this.dateBasedFlightArray[i].ediType === this.ediType){
                fn = this.dateBasedFlightArray[i].flightNumbers;
              }  
            }        
            var obj="";
            let k=0;
            this.flightNumbers = [];
              if(fn.length){
                this.errorDate ='';
                for(let j = 0;j <= fn.length-1; j++){
                  obj="";
                  obj = fn[j];                 
                    this.flightNumbers[k] = obj['flightNumber'];
                    k++;
                }
              }
              else{
                this.errorDate = "Please select valid date";
              }
          }
        else{
          setTimeout(() => {
            this.progressBar = false;
            this.error = "Some network error occurred";
          }, 2000);        
        }     
      },
      error => {
        this.progressBar = false;
        this.error = "Server Error";
            
       })
     
     
      if (this.selectedDate == null || this.selectedDate === '') {
        this.errorMsg = 'Please Select Valid Date';            
        return;
      }  
    }

    // slider scrolling function
    fnPagination(idx) {
      this.slidIdx = idx ? idx : 1;
    }
  
    ngOnInit() {     
      this.username = sessionStorage.getItem('username');    

    }

  }
