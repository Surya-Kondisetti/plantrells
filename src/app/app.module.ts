import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { WelcomeComponent } from './welcome/welcome.component';
import { PagenotfoundComponent } from './pagenotfound/pagenotfound.component';
import { PlantsComponent } from './plants/plants.component';
import { ContactusComponent } from './contactus/contactus.component';
import { NavbarComponent } from './commoncomponents/navbar/navbar.component';
import { FooterComponent } from './commoncomponents/footer/footer.component';
import { FeedbacksComponent } from './commoncomponents/feedbacks/feedbacks.component';
import { BannerComponent } from './gallerys/banner/banner.component';
import { GandeningtipsComponent } from './gallerys/gandeningtips/gandeningtips.component';

import { GallerysComponent } from './gallerys/gallerys.component';
import { GalleryComponent } from './gallerys/gallery/gallery.component';
import { Banner1Component } from './welcome/banner1/banner1.component';
import { AboutusComponent } from './welcome/aboutus/aboutus.component';
import { SliderComponent } from './welcome/slider/slider.component';
import { ProductsComponent } from './welcome/products/products.component';
import { FeedbackComponent } from './welcome/feedback/feedback.component';
import { RatingsComponent } from './welcome/ratings/ratings.component';
import { GettouchComponent } from './welcome/gettouch/gettouch.component';
import { PlantShopComponent } from './plants/plant-shop/plant-shop.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ExperienceComponent } from './contactus/experience/experience.component';
import { HelpsComponent } from './contactus/helps/helps.component';
import { Banner2Component } from './plants/plant-shop/banner2/banner2.component';
import { Banner3Component } from './contactus/banner3/banner3.component';
import { MapsComponent } from './contactus/maps/maps.component';
import { TeamComponent } from './team/team.component';
import { TeamsComponent } from './team/teams/teams.component';



@NgModule({
  declarations: [
    AppComponent,
    WelcomeComponent,
    PagenotfoundComponent,
    PlantsComponent,
    ContactusComponent,
    NavbarComponent,
    FooterComponent,
    FeedbacksComponent,
    BannerComponent,
    GandeningtipsComponent,
    GallerysComponent,
    GalleryComponent,
    Banner1Component,
    AboutusComponent,
    SliderComponent,
    ProductsComponent,
    FeedbackComponent,
    RatingsComponent,
    GettouchComponent,
    PlantShopComponent,
    ExperienceComponent,
    HelpsComponent,
    Banner2Component,
    Banner3Component,
    MapsComponent,
    TeamComponent,
    TeamsComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
