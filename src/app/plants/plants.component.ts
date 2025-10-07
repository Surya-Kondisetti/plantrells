import { Component } from '@angular/core';

@Component({
  selector: 'app-plants',
  templateUrl: './plants.component.html',
  styleUrls: ['./plants.component.css']
})
export class PlantsComponent {
 plants = [
    {
      name: 'Adonsonia-Digitata',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Tropical',
      city: 'Rajahmundry',
      image: '../../../assets/Cropped/Adonsonia-digitata---Exotic.png',
    },
    {
      name: 'Cactus',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Kakinada',
      image: '../../../assets/Cropped/Alpinia-zerumbeta-variegated-- Indoor.png',
    },
    {
      name: 'Flowers',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Flowers',
      city: 'Visakhapatnam',
      image: '../../../assets/Cropped/Apollo-ficus.png',
    },
    {
      name: 'Tropical Plant',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Tropical',
      city: 'Vijayawada',
      image: '../../../assets/Cropped/Areca-plam.png',
    },
    {
      name: 'Cactus Plant',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Eluru',
      image: '../../../assets/Cropped/Bird-of-paradise---Indoor-variant.png',
    },
    {
      name: 'Succulent',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Indoor',
      city: 'Rajahmundry',
      image: '../../../assets/Cropped/Bostern-fern---indore-variant.png',
    },
    {
      name: 'Aloe Vera',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Indoor',
      city: 'Kakinada',
      image: '../../../assets/Cropped/Brassica---Shaded-variant.png',
    },
    {
      name: 'Fern',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Indoor',
      city: 'Visakhapatnam',
      image: '../../../assets/Cropped/Ceelone-coconut.png',
    },
    {
      name: 'Rose',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Flowers',
      city: 'Vijayawada',
      image: '../../../assets/Cropped/Champion-palm---Palm-variant.png',
    },
    {
      name: 'Tulip',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Flowers',
      city: 'Eluru',
      image: '../../../assets/Cropped/Christmas-tree---Shaded-variant.png',
    },
    {
      name: 'Orchid',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Flowers',
      city: 'Rajahmundry',
      image: '../../../assets/Cropped/Desi-Nuda-Bonsai.png',
    },
    {
      name: 'Bamboo',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/Cropped/Dwarf-Chinese-pink-heliconia---flower variant.png',
    }
    ,
    {
      name: 'Bamboo',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/Cropped/Dwarf-Eugenia---Exotic.png',
    }
    ,
    {
      name: 'Bamboo',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/Cropped/Ficus-lyrata---Indoor-variant.png',
    }
    ,
    {
      name: 'Bamboo',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/Cropped/Fishtail-palm.png',
    }
    ,
    {
      name: 'Bamboo',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/Cropped/Foxtail-palm---palm-variant.png',
    }
    ,
    {
      name: 'Bamboo',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/Cropped/Furcuria---Exotic.png',
    }
    ,
    {
      name: 'Bamboo',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/Cropped/Golden-Manila-palm.png',
    }
    ,
    {
      name: 'Bamboo',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/Cropped/Grands-palm.png',
    }
    ,
    {
      name: 'Bamboo',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/Cropped/Kentia---palm-variant.png',
    }
    ,
    {
      name: 'Bamboo',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/Cropped/Kentia-palm.png',
    }
    ,
    {
      name: 'Bamboo',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/Cropped/Lawn-grass.png',
    }
    ,
    {
      name: 'Bamboo',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/Cropped/London-pine---Exotic.png',
    }
    ,
    {
      name: 'Bamboo',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/Cropped/Lovely-ficus-cone---Exotic.png',
    }
    ,
    {
      name: 'Bamboo',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/Cropped/Mahatma.png',
    }
    ,
    {
      name: 'Bamboo',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/Cropped/Malfigia-balls,cones.png',
    }
    ,
    {
      name: 'Bamboo',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/Cropped/Mango-banginapalli.png',
    }
    ,
    {
      name: 'Bamboo',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/Cropped/Manila-Palm.png',
    }
    ,
    {
      name: 'Bamboo',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/Cropped/Manila-Palm.png',
    }
    ,
    {
      name: 'Bamboo',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/Cropped/Monestra---Indoor.png',
    }
    ,
    {
      name: 'Bamboo',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/Cropped/Multicolor-Bougainvillea.png',
    }
    ,
    {
      name: 'Bamboo',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/Cropped/Multiplex-bamboo.png',
    }
    ,
    {
      name: 'Bamboo',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/Cropped/Murraya-Exotica---Flower-variant.png',
    }
    ,
    {
      name: 'Bamboo',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/Cropped/New-Golden-bamboo.png',
    }

    ,
    {
      name: 'Bamboo',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/Cropped/Nuda-ficus-cone---Exotic.png',
    }

    ,
    {
      name: 'Bamboo',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/Cropped/Ornamental-banana.png',
    }

    ,
    {
      name: 'Bamboo',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/Cropped/Petra-croutons.png',
    }
    ,
    {
      name: 'Bamboo',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/Cropped/Philodendrom-sellum---Indoor-variant.png',
    }
    ,
    {
      name: 'Bamboo',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/Cropped/Philodendron-Xanadu---Indoor.png',
    }
    ,
    {
      name: 'Bamboo',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/Cropped/Phonex-palm.png',
    }
    ,
    {
      name: 'Bamboo',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/Cropped/Pink-ball-tree---Flowering tree.png',
    }
    ,
    {
      name: 'Bamboo',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/Cropped/pisonia-alba.png',
    }
    ,
    {
      name: 'Bamboo',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/Cropped/Plumeria-America-Dwarf---Flower-variant.png',
    }
    ,
    {
      name: 'Bamboo',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/Cropped/Plumeria-pudica---Flower-variant.png',
    }
    ,
    {
      name: 'Bamboo',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/Cropped/pong-pong.png',
    }
    ,
    {
      name: 'Bamboo',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/Cropped/Rain-tree.png',
    }

     ,
    {
      name: 'Bamboo',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/Cropped/Raphis-palm---Shaded-and-palm-variant.png',
    }
    ,
    {
      name: 'Bamboo',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/Cropped/Red-ginger---Flower-variant.png',
    }
    ,
    {
      name: 'Bamboo',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/Cropped/Ryder-machira---Exotic.png',
    }
    ,
    {
      name: 'Bamboo',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/Cropped/Sannangy-coconut.png',
    }
    ,
    {
      name: 'Bamboo',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/Cropped/Silver-yucca---Exotic-variant.png',
    }
    ,
    {
      name: 'Bamboo',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/Cropped/Supari-palm---palm-variant.png',
    }
    ,
    {
      name: 'Bamboo',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/Cropped/Terminalia-variegated---Exotic.png',
    }
    ,
    {
      name: 'Bamboo',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/Cropped/Travelar-palm.png',
    }
    ,
    {
      name: 'Bamboo',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/Cropped/Triangular-palm.png',
    },
    {
      name: 'Bamboo',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/Cropped/Washingtonia-palm.png',
    }

  ];

}
