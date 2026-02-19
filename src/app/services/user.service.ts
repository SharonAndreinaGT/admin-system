import { Injectable } from "@angular/core";
import { User } from "../models/user";

@Injectable({
  providedIn: "root"
})
export class UserService {
  private users: User[] = [
    { id: 1, name: "karla", email: "karla@example.com", role: "admin" },
    { id: 2, name: "juan", email: "juan@example.com", role: "user" }
  ];

  constructor() {}

  addUser(user: User) {
    this.users.push(user);
  }

  getUsers(): User[] {
    return this.users;
  }
}