import { Component } from '@angular/core';

@Component({
  selector: 'app-slider',
  templateUrl: './slider.component.html',
  styleUrls: ['./slider.component.css']
})
export class SliderComponent {

  sliders=[
    {
      src:'../../../assets/silders/varities.png',
      alt:'logo'
    },
    {
      src:'../../../assets/silders/quote.png',
      alt:'logo'
    },
    {
      src:'../../../assets/silders/transpare.png',
      alt:'logo'
    }
  ]
}
