import { Component, OnInit } from '@angular/core';
import { AngularFireAuth } from 'angularfire2/auth';
import { PreferencesService } from '../services/preferences.service';

@Component({
  selector: 'app-settings',
  templateUrl: './settings.component.html'
})
export class SettingsComponent implements OnInit {
  account: any;
  saved = false;

  constructor(public auth: AngularFireAuth, public preferences: PreferencesService) {
    this.account = this.auth.authState;
  }

  ngOnInit(): void {
    this.preferences.load();
  }

  updateCompact(value: boolean): void {
    this.preferences.setCompactView(value);
    this.showSaved();
  }

  updateMotion(value: boolean): void {
    this.preferences.setReducedMotion(value);
    this.showSaved();
  }

  providerName(providerId: string): string {
    if (providerId === 'google.com') { return 'Google'; }
    if (providerId === 'password') { return 'Correo y contraseña'; }
    return 'Cuenta Firebase';
  }

  private showSaved(): void {
    this.saved = true;
    setTimeout(() => { this.saved = false; }, 2200);
  }
}
