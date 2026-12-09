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
 installInstalled = false;
 installMessage = '';

 constructor(public afAuth: AngularFireAuth, private router: Router, public preferences: PreferencesService,
             @Inject(PLATFORM_ID) platformId: Object) {
   this.preferences.load();
   if (isPlatformBrowser(platformId)) {
     const browserWindow = window as any;
     this.deferredInstallPrompt = browserWindow.__lumaInstallPrompt || null;
     this.installInstalled = window.matchMedia('(display-mode: standalone)').matches;
     window.addEventListener('luma-install-ready', () => {
       this.deferredInstallPrompt = browserWindow.__lumaInstallPrompt;
     });
     window.addEventListener('luma-app-installed', () => {
       this.deferredInstallPrompt = null;
       this.installInstalled = true;
       this.installMessage = 'Luma quedó instalada. Ya puedes abrirla desde el escritorio.';
     });
   }
 }

  cerrandoSesion = false;
  errorSalida = '';
  animacionRecarga = false;
  menuAbierto = false;

  cerrarMenu(): void { this.menuAbierto = false; }

  async instalarAplicacion(): Promise<void> {
    if (!this.deferredInstallPrompt) {
      this.installMessage = 'En Chrome, abre ⋮ > Guardar y compartir > Instalar página como aplicación.';
      return;
    }
    const promptEvent = this.deferredInstallPrompt;
    this.deferredInstallPrompt = null;
    promptEvent.prompt();
    const choice = await promptEvent.userChoice;
    if (choice && choice.outcome === 'accepted') {
      this.installMessage = 'Luma se está instalando. La encontrarás en el escritorio.';
    } else {
      this.installMessage = 'La instalación se canceló. Puedes volver a intentarlo desde el menú de Chrome.';
    }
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
