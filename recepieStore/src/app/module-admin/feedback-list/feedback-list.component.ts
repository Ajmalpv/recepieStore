import { Component } from '@angular/core';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-feedback-list',
  templateUrl: './feedback-list.component.html',
  styleUrl: './feedback-list.component.css'
})
export class FeedbackListComponent {
  feedback:any=[]
constructor(private api:ApiService){}
ngOnInit(){
  this.getfeedBackList()
}

getfeedBackList(){
  this.api.getAllFeedbackAPI().subscribe((res:any)=>{
    console.log(res);
    this.feedback=res
    
  })

}

updatefeedback(id:string,status:string){
  this.api.updateFeedbackstatusAPI(id,status).subscribe((res:any)=>{
    console.log(res);
    this.getfeedBackList()
  })
}

}
