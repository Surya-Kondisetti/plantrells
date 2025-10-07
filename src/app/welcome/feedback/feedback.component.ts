import { Component } from '@angular/core';

@Component({
  selector: 'app-feedback',
  templateUrl: './feedback.component.html',
  styleUrls: ['./feedback.component.css']
})
export class FeedbackComponent {

  details = [
    {
      src: '../../../assets/cards/images.png',
      alt: 'profile1',
      title: 'Jeff Bens',
      desc: "I've purchased several plants from this website, and overall, I'm very satisfied. The quality of the plants is fantastic, and the variety is great."
    },
    {
      src: '../../../assets/cards/images2.png',
      alt: 'profile1',
      title: 'Katrina ken',
      desc: "I've purchased several plants from this website, and overall, I'm very satisfied. The quality of the plants is fantastic, and the variety is great."
    }

  ]
}
