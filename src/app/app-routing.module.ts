import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { WelcomeComponent } from './welcome/welcome.component';

import { PagenotfoundComponent } from './pagenotfound/pagenotfound.component';
import { PlantsComponent } from './plants/plants.component';
import { GallerysComponent } from './gallerys/gallerys.component';
import { ContactusComponent } from './contactus/contactus.component';
import { TeamComponent } from './team/team.component';

const routes: Routes = [
  {path:'',component:WelcomeComponent},
  {path:'gallery',component:GallerysComponent},
  {path:'plants',component:PlantsComponent},
  {path:'contactus',component:ContactusComponent},
  {path:'team',component:TeamComponent},
  {path:'**',component:PagenotfoundComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
