import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from '../../services/api.service';
import * as Highcharts from 'highcharts';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
})
export class DashboardComponent {
  issidebarOpen: boolean = true;
  colwidth: string = 'col-lg-10';

  // property for dashbord
  userCount: number = 0;
  recipesCount: number = 0;
  downloadsCount: number = 0;
  feedbackCount: number = 0;
  // storing date
  selected: Date = new Date();

  // chart
  Highcharts: typeof Highcharts = Highcharts;

  chartOptions = {};

  constructor(private router: Router,private api: ApiService) {
    if(localStorage.getItem('chart')){
      let chartData=JSON.parse(localStorage.getItem('chart')||'')

       this.chartOptions = {
      chart: {
        type: 'bar',
      },
      title: {
        text: 'Analysis of Download Recipes based on Cuisine',
        aligin: 'left',
      },
      xAxis: {
        type: 'Category',
      },
      yAxis: {
        title: {
          text: 'Total Download Recipe Count',
        },
      },
      credits: {
        enable: false,
      },
      series: [
        {
          name: 'Cuisine',
          type: 'bar',
          colorByPoint: true,
          data: chartData,
        },
      ],
    };
    }
   
  }

  //npm i highchart@12.4.0
  // npm i highcharts-angular@3.1.2

  ngOnInit() {
    this.getuserCount();
    this.getRecipesCount();
    this.getdownloadsCount();
    this.getFeedbackCount();
  }
  menuClick() {
    this.issidebarOpen = !this.issidebarOpen;
    this.colwidth = 'col';
  }

  logout() {
    sessionStorage.clear();
    this.router.navigateByUrl('/');
    localStorage.clear()
  }

  getuserCount() {
    this.api.getAllUsersAPI().subscribe((res: any) => {
      this.userCount = res.length;
      console.log(this.userCount);
    });
  }
  getRecipesCount() {
    this.api.getAllRecipesAdminAPI().subscribe((res: any) => {
      this.recipesCount = res.length;
    });
  }

  getdownloadsCount() {
    this.api.getAllDownloadAPI().subscribe((res: any) => {
      this.downloadsCount = res
        .map((item: any) => item.count)
        .reduce((a: any, b: any) => a + b);
        
       
      
      
    });
  }
  getFeedbackCount() {
    this.api.getAllFeedbackAPI().subscribe((res: any) => {
      this.feedbackCount = res.filter(
        (item: any) => item.status == 'Pending',
      ).length;
    });
  }
}
