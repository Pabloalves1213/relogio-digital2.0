import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { RelogioComponent } from './pages/relogio/relogio.component';
import { DataComponent } from './pages/data/data.component';
import { TempoComponent } from './pages/tempo/tempo.component';

@NgModule({
  declarations: [
    AppComponent,
    RelogioComponent,
    DataComponent,
    TempoComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
