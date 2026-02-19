import { Component } from '@angular/core';
import { UserService } from '../../services/user.service';
import { User } from '../../models/user';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './users.html'
})
export class Users {

  users: User[] = [];
  name = '';
  email = '';

  constructor(private service: UserService) {
    this.users = service.getUsers();
  }

  add() {
    const newUser: User = {
      id: this.users.length + 1,
      name: this.name,
      email: this.email, 
      role: 'user'
    };

    this.service.addUser(newUser);
  }
}
