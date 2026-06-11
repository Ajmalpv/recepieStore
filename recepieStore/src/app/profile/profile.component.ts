import { Component } from '@angular/core';
import { HeaderComponent } from '../header/header.component';
import { ApiService } from '../services/api.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [HeaderComponent],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css',
})
export class ProfileComponent {
  downloadRecipe: any = [];
  profilePic: string =
    'https://media.istockphoto.com/id/1130884625/vector/user-member-vector-icon-for-ui-user-interface-or-profile-face-avatar-app-in-circle-design.jpg?s=612x612&w=0&k=20&c=1ky-gNHiS2iyLsUPQkxAtPBWH1BZt0PKBB1WBtxQJRE=';

  constructor(private api: ApiService) {}
  ngOnInit() {
    this.getDownloadRecipe();
    const user = JSON.parse(sessionStorage.getItem('user') || '');
    if (user.profile != '') {
      this.profilePic = user.profile;
    }
  }

  getDownloadRecipe() {
    this.api.getDownloadRecipeApi().subscribe((res: any) => {
      console.log(res);
      this.downloadRecipe = res;
    });
  }

  getfile(event: any) {
    console.log('-------------');

    let uploadFile = event.target.files[0];
    // convert file  into url
    const fr = new FileReader();
    fr.readAsDataURL(uploadFile);
    fr.onload = (event: any) => {
      console.log(event.target.result); //daserdr.
      this.profilePic = event.target.result;
    };
  }
  editProfile() {
    this.api.ProfileUpdateAPI({ profilePic: this.profilePic }).subscribe((res: any) => {
        sessionStorage.setItem('user', JSON.stringify(res));
        console.log(res);

        this.profilePic = res.profile;
        alert('Profile Updated successfull');
      });
  }
}
