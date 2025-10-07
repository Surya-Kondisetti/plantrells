import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css']
})
export class ProductsComponent implements OnInit {
  categories = [
    'Fruit Plants',
    'Indoor Plants',
    'Flowering Plants',
    'Landscape Plants',
    'Herbs Plants',
    'Tropical Plants',
    'Grasses',
  ];

  plants = [
    { name: 'Mini Pixie', category: 'Fruit Plants', image: '../../../assets/plants/fruit/fruit-plant 1.png' },
    { name: 'Gold Allusion', category: 'Fruit Plants', image: '../../../assets/plants/fruit/img.png' },
    { name: 'Mini Pixie', category: 'Fruit Plants', image: '../../../assets/plants/fruit/bush-indoor-decorative-paper-wooden-board-with-apples-pears 1.png' },
    { name: 'Gold Allusion', category: 'Fruit Plants', image: '../../../assets/plants/fruit/live-home-flower-decor 1.png' },
    { name: 'Mini Pixie', category: 'Fruit Plants', image: '../../../assets/plants/fruit/fruit-plant 1.png' },
    { name: 'Gold Allusion', category: 'Fruit Plants', image: '../../../assets/plants/fruit/img.png' },
    { name: 'Mini Pixie', category: 'Fruit Plants', image: '../../../assets/plants/fruit/bush-indoor-decorative-paper-wooden-board-with-apples-pears 1.png' },
    { name: 'Gold Allusion', category: 'Fruit Plants', image: '../../../assets/plants/fruit/live-home-flower-decor 1.png' },
    { name: 'Mini Pixie', category: 'Fruit Plants', image: '../../../assets/plants/fruit/fruit-plant 1.png' },
    { name: 'Gold Allusion', category: 'Fruit Plants', image: '../../../assets/plants/fruit/img.png' },
    { name: 'Mini Pixie', category: 'Fruit Plants', image: '../../../assets/plants/fruit/bush-indoor-decorative-paper-wooden-board-with-apples-pears 1.png' },
    { name: 'Gold Allusion', category: 'Fruit Plants', image: '../../../assets/plants/fruit/live-home-flower-decor 1.png' },
    { name: 'Mini Pixie', category: 'Fruit Plants', image: '../../../assets/plants/fruit/fruit-plant 1.png' },
    { name: 'Gold Allusion', category: 'Fruit Plants', image: '../../../assets/plants/fruit/img.png' },
    { name: 'Mini Pixie', category: 'Fruit Plants', image: '../../../assets/plants/fruit/bush-indoor-decorative-paper-wooden-board-with-apples-pears 1.png' },
    { name: 'Gold Allusion', category: 'Fruit Plants', image: '../../../assets/plants/fruit/live-home-flower-decor 1.png' },
  ];

  selectedCategory = 'Fruit Plants';
  paginatedPlants: any[][] = [];
  currentSlide = 0;

  ngOnInit() {
    this.updatePaginatedPlants();
    this.autoSlide();
  }

  selectCategory(category: string) {
    this.selectedCategory = category;
    this.currentSlide = 0;
    this.updatePaginatedPlants();
  }

  updatePaginatedPlants() {
    const filteredPlants = this.plants.filter(plant => plant.category === this.selectedCategory);
    this.paginatedPlants = [];
    for (let i = 0; i < filteredPlants.length; i += 4) {
      this.paginatedPlants.push(filteredPlants.slice(i, i + 4));
    }
  }

  goToSlide(index: number) {
    this.currentSlide = index;
  }

  autoSlide() {
    setInterval(() => {
      this.currentSlide = (this.currentSlide + 1) % this.paginatedPlants.length;
    }, 5000); // Change slide every 5 seconds
  }
}
