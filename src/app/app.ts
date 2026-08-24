import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DashboardComponent } from "./components/dashboard/dashboard";
import { SidebarComponent } from "./components/side-bar/side-bar";
import { TopbarComponent } from "./components/topbar/topbar";
import { LoginComponent } from "./components/login/login";
import { Layout } from './components/layout/layout';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, DashboardComponent, SidebarComponent, TopbarComponent, LoginComponent, Layout],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('missionPulse');
}
