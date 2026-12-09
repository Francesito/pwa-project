import {Component, Inject, PLATFORM_ID} from '@angular/core';
import {isPlatformBrowser} from '@angular/common';
import { AngularFireAuth } from 'angularfire2/auth';
import { Router } from '@angular/router';
import { PreferencesService } from '../services/preferences.service';

@Component({
  selector: 'app-root',
  templateUrl: `app.component.html`,
  styles: []
})
export class AppComponent {

 private deferredInstallPrompt: any = null;
 installAvailable = false;

 constructor(public afAuth: AngularFireAuth, private router: Router, public preferences: PreferencesService,
             @Inject(PLATFORM_ID) platformId: Object) {
   this.preferences.load();
   if (isPlatformBrowser(platformId)) {
     window.addEventListener('beforeinstallprompt', (event: any) => {
       event.preventDefault();
       this.deferredInstallPrompt = event;
       this.installAvailable = true;
     });
     window.addEventListener('appinstalled', () => {
       this.deferredInstallPrompt = null;
       this.installAvailable = false;
     });
   }
 }

  cerrandoSesion = false;
  errorSalida = '';
  animacionRecarga = false;
  menuAbierto = false;

  cerrarMenu(): void { this.menuAbierto = false; }

  async instalarAplicacion(): Promise<void> {
    if (!this.deferredInstallPrompt) { return; }
    const promptEvent = this.deferredInstallPrompt;
    this.deferredInstallPrompt = null;
    this.installAvailable = false;
    promptEvent.prompt();
    await promptEvent.userChoice;
  }

  animarInicio(): void {
    this.animacionRecarga = false;
    setTimeout(() => { this.animacionRecarga = true; }, 20);
    setTimeout(() => { this.animacionRecarga = false; }, 650);
  }

  async logout(): Promise<void> {
    if (this.cerrandoSesion) { return; }
    this.cerrandoSesion = true;
    this.errorSalida = '';
    try {
      await this.afAuth.auth.signOut();
      this.cerrarMenu();
      await this.router.navigate(['/login']);
    } catch (_) {
      this.errorSalida = 'No se pudo cerrar sesión. Inténtalo de nuevo.';
    } finally {
      this.cerrandoSesion = false;
    }
  }
}
