import { Component } from '@angular/core';

@Component({
  selector: 'app-gandeningtips',
  templateUrl: './gandeningtips.component.html',
  styleUrls: ['./gandeningtips.component.css']
})
export class GandeningtipsComponent {

  cards = [
    {
      src:'https://hips.hearstapps.com/hmg-prod/images/backyard-vegetable-garden-1525293686.jpg?resize=1200:*',
      alt:'logo',
      title:'10 Tips for Starting Your Own Vegetable Garden',
      desc:'Starting a vegetable garden is easier than you think! From choosing the right spot to knowing which plants thrive in your climate.',
      archor:'Read More'
    },
    {
      src:'https://th.bing.com/th/id/OIP.rjx0Sv_dNqEPjUOiJBgQaAHaE7?rs=1&pid=ImgDetMain',
      alt:'logo',
      title:'Best Plants for a Low-Maintenance Garden',
      desc:'Want a beautiful garden without spending hours maintaining it? These low-maintenance plants are perfect for busy gardeners.',
      archor:'Read More'
    },
    {
      src:'https://cf.ltkcdn.net/garden/images/std/327616-800x533-low-maintenance-indoor-plants.jpg',
      alt:'logo',
      title:'How to Attract Birds and Butterflies to Your Garden',
      desc:'No backyard? No problem! With container gardening, you can grow flowers, herbs, and even vegetables in small spaces like balconies and patios.',
      archor:'Read More'
    }
  ]
}
