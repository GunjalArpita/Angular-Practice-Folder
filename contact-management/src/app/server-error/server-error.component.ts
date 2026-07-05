import { Component } from '@angular/core';
import { RouterLink,RouterModule } from '@angular/router';
@Component({
  selector: 'app-server-error',
  standalone: true,
  imports: [RouterLink,RouterModule],
  templateUrl: './server-error.component.html',
  styleUrl: './server-error.component.css'
})
export class ServerErrorComponent {

}
