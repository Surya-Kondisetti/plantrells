import { Component } from '@angular/core';

@Component({
  selector: 'app-gallery',
  templateUrl: './gallery.component.html',
  styleUrls: ['./gallery.component.css']
})
export class GalleryComponent {
  cards = [
    { src: '../../../assets/gallery/image.png', alt: 'Plant leaves',title:'Your Text Here' },
    { src: '../../../assets/gallery/gallery3.png', alt: 'A garden we’ve created for our clients' },
    { src: '../../../assets/gallery/gallery2.png', alt: 'Empty placeholder' },
    { src: '../../../assets/gallery/image (1).png', alt: 'Indoor potted plants' },
    { src: '../../../assets/gallery/image (2).png', alt: 'Greenhouse with tomatoes' }
  ];
}
