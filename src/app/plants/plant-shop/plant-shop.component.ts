import { Component } from '@angular/core';
import { jsPDF } from 'jspdf';

@Component({
  selector: 'app-plant-shop',
  templateUrl: './plant-shop.component.html',
  styleUrls: ['./plant-shop.component.css'],
})
export class PlantShopComponent {
  priceRange = 50;
  priceFilterVisible = true;
  cityFilterVisible = true;
  typeFilterVisible = true;

  cities = ['Rajahmundry', 'Kakinada', 'Visakhapatnam', 'Vijayawada', 'Eluru'];
  types = ['Indoor', 'Outdoor', 'Tropical', 'Decorative', ''];
  categories = ['All', 'Monstera', 'Cactus', 'Flowers', 'Seeds'];

  selectedCities: { [key: string]: boolean } = {};
  selectedTypes: { [key: string]: boolean } = {};
  selectedCategory = 'All';

  searchQuery = '';
  plantToSendPDF: any;
  whatsAppModalVisible = false;
  whatsAppNumber = '';


  plants = [
    {
      name: 'Adonsonia-digitata---Exotic',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Tropical',
      city: 'Rajahmundry',
      image: '../../../assets/Cropped/Adonsonia-digitata---Exotic.png',
    },
    {
      name: 'Alpinia-zerumbeta-variegated--Indoor',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Kakinada',
      image: '../../../assets/Cropped/Alpinia-zerumbeta-variegated-- Indoor.png',
    },
    {
      name: 'Apollo-ficus',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Flowers',
      city: 'Visakhapatnam',
      image: '../../../assets/Cropped/Apollo-ficus.png',
    },
    {
      name: 'Areca-plam',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Tropical',
      city: 'Vijayawada',
      image: '../../../assets/Cropped/Areca-plam.png',
    },
    {
      name: 'Bird-of-paradise---Indoor-variant',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Eluru',
      image: '../../../assets/Cropped/Bird-of-paradise---Indoor-variant.png',
    },
    {
      name: 'Bostern-fern---indore-variant',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Indoor',
      city: 'Rajahmundry',
      image: '../../../assets/Cropped/Bostern-fern---indore-variant.png',
    },
    {
      name: 'Brassica---Shaded-variant',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Indoor',
      city: 'Kakinada',
      image: '../../../assets/Cropped/Brassica---Shaded-variant.png',
    },
    {
      name: 'Ceelone-coconut',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Indoor',
      city: 'Visakhapatnam',
      image: '../../../assets/Cropped/Ceelone-coconut.png',
    },
    {
      name: 'Champion-palm---Palm-variant',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Flowers',
      city: 'Vijayawada',
      image: '../../../assets/Cropped/Champion-palm---Palm-variant.png',
    },
    {
      name: 'Christmas-tree---Shaded-variant',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Flowers',
      city: 'Eluru',
      image: '../../../assets/Cropped/Christmas-tree---Shaded-variant.png',
    },
    {
      name: 'Desi-Nuda-Bonsai',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Flowers',
      city: 'Rajahmundry',
      image: '../../../assets/Cropped/Desi-Nuda-Bonsai.png',
    },
    {
      name: 'Dwarf-Chinese-pink-heliconia---flower-variant',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/Cropped/Dwarf-Chinese-pink-heliconia---flower variant.png',
    },
    {
      name: 'Dwarf-Eugenia---Exotic',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/Cropped/Dwarf-Eugenia---Exotic.png',
    },
    {
      name: 'Ficus-lyrata---Indoor-variant',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/Cropped/Ficus-lyrata---Indoor-variant.png',
    },
    {
      name: 'Fishtail-palm',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/Cropped/Fishtail-palm.png',
    },
    {
      name: 'Foxtail-palm---palm-variant',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/Cropped/Foxtail-palm---palm-variant.png',
    },
    {
      name: 'Furcuria---Exotic',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/Cropped/Furcuria---Exotic.png',
    },
    {
      name: 'Golden-Manila-palm',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/Cropped/Golden-Manila-palm.png',
    },
    {
      name: 'Grands-palm',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/Cropped/Grands-palm.png',
    },
    {
      name: 'Kentia---palm-variant',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/Cropped/Kentia---palm-variant.png',
    },
    {
      name: 'Kentia-palm',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/Cropped/Kentia-palm.png',
    },


    {
      name: 'Lawn-grass',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/Cropped/Lawn-grass.png',
    }
    ,
    {
      name: 'London-pine---Exotic',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/Cropped/London-pine---Exotic.png',
    }
    ,
    {
      name: 'Lovely-ficus-cone---Exotic',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/Cropped/Lovely-ficus-cone---Exotic.png',
    }
    ,
    {
      name: 'Mahatma',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/Cropped/Mahatma.png',
    }
    ,
    {
      name: 'Malfigia-balls,cones',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/Cropped/Malfigia-balls,cones.png',
    }
    ,
    {
      name: 'Mango-banginapalli',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/Cropped/Mango-banginapalli.png',
    }
    ,
    {
      name: 'Manila-Palm',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/Cropped/Manila-Palm.png',
    }
    ,
    {
      name: 'Monestra---Indoor',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/Cropped/Monestra---Indoor.png',
    }
    ,
    {
      name: 'Multicolor-Bougainvillea',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/Cropped/Multicolor-Bougainvillea.png',
    }
    ,
    {
      name: 'Multiplex-bamboo',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/Cropped/Multiplex-bamboo.png',
    }
    ,
    {
      name: 'Murraya-Exotica---Flower-variant',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/Cropped/Murraya-Exotica---Flower-variant.png',
    }
    ,
    {
      name: 'New-Golden-bamboo',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/Cropped/New-Golden-bamboo.png',
    }
    ,
    {
      name: 'Nuda-ficus-cone---Exotic',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/Cropped/Nuda-ficus-cone---Exotic.png',
    }
    ,
    {
      name: 'Ornamental-banana',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/Cropped/Ornamental-banana.png',
    }
    ,
    {
      name: 'Petra-croutons',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/Cropped/Petra-croutons.png',
    }
    ,
    {
      name: 'Philodendrom-sellum---Indoor-variant',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/Cropped/Philodendrom-sellum---Indoor-variant.png',
    }
    ,
    {
      name: 'Philodendron-Xanadu---Indoor',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/Cropped/Philodendron-Xanadu---Indoor.png',
    }
    ,
    {
      name: 'Phonex-palm',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/Cropped/Phonex-palm.png',
    }
    ,
    {
      name: 'Pink-ball-tree---Flowering tree',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/Cropped/Pink-ball-tree---Flowering tree.png',
    }
    ,
    {
      name: 'pisonia-alba',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/Cropped/pisonia-alba.png',
    }
    ,
    {
      name: 'Rain-tree',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/Cropped/Rain-tree.png',
    },

    {
      name: 'Raphis Palm - Shaded and Palm Variant',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/Cropped/Raphis-palm---Shaded-and-palm-variant.png',
    },
    {
      name: 'Red Ginger - Flower Variant',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/Cropped/Red-ginger---Flower-variant.png',
    },
    {
      name: 'Ryder Machira - Exotic',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/Cropped/Ryder-machira---Exotic.png',
    },
    {
      name: 'Sannangy Coconut',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/Cropped/Sannangy-coconut.png',
    },
    {
      name: 'Silver Yucca - Exotic Variant',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/Cropped/Silver-yucca---Exotic-variant.png',
    },
    {
      name: 'Supari Palm - Palm Variant',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/Cropped/Supari-palm---palm-variant.png',
    },
    {
      name: 'Terminalia Variegated - Exotic',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/Cropped/Terminalia-variegated---Exotic.png',
    },
    {
      name: 'Travelar Palm',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/Cropped/Travelar-palm.png',
    },
    {
      name: 'Triangular Palm',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/Cropped/Triangular-palm.png',
    },
    {
      name: 'Washingtonia Palm',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/Cropped/Washingtonia-palm.png',
    },
    {
      name: 'Alstonia Scholaris Plant (Blackboard Tree or Devil Tree)',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/newplants/Alstonia scholaris plant(Blackboard Tree or Devil Tree).png',
    },
    {
      name: 'Areca Palm (Butterfly Palm or Golden Cane Palm)',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/newplants/areca palm( butterfly palm or golden cane palm).png',
    },
    {
      name: 'Artabotrys Hexapetalus Plant (Hari Champa or Manoranjitham)',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/newplants/Artabotrys hexapetalus plant, also known as Hari Champa or Manoranjitham..png',
    },
    {
      name: 'Phonex Palm',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/Cropped/Phonex-palm.png',
    }

    ,
    {
      name: 'Cassia Fistula Tree - Golden Shower Tree',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/newplants/Cassia fistula tree - Golden Shower Tree.png',
    },
    {
      name: 'Cerbera Odollam - Suicide Tree or Pong-Pong',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/newplants/Cerbera odollam, also called the suicide tree or pong-pong..png',
    },
    {
      name: 'Citrus Limon',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/newplants/Citrus limon.png',
    },
    {
      name: 'Cordia Sebestena - Geiger Tree',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/newplants/Cordia sebestena, also known as the Geiger tree.png',
    },
    {
      name: 'Cordyline Fruticosa',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/newplants/Cordyline fruticosa.png',
    },
    {
      name: 'Cycas Revoluta - Sago Palm or King Sago Palm',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/newplants/Cycas revoluta - Sago Palm or King Sago Palm.png',
    },
    {
      name: 'Dracaena Marginata Tricolor - Dragon Tree or Madagascar Dragon Tree',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/newplants/Dracaena marginata Tricolor( Dragon Tree or Madagascar Dragon Tree).png',
    },
    {
      name: 'Ensete Ventricosum - Ethiopian Banana, Abyssinian Banana, or False Banana',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/newplants/Ensete ventricosum - Ethiopian banana, Abyssinian banana, or False Banana.png',
    },
    {
      name: 'Fern Tree (Filicium Decipiens)',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/newplants/Fern Tree( Filicium decipiens).png',
    },
    {
      name: 'Ficus Auriculata - Roxburgh Fig or Elephant Ear Fig Tree',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/newplants/Ficus auriculata, Roxburgh fig or Elephant Ear Fig Tree..png',
    },
    {
      name: 'Ficus Nuda Multi Head Plant',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/newplants/Ficus Nuda Multi Head plant.png',
    },
    {
      name: 'Garcinia Subelliptica - Happiness Tree',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/newplants/Garcinia subelliptica or Happiness Tree.png',
    },
    {
      name: 'Gleditsia Triacanthos - Honey Locust',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/newplants/Gleditsia triacanthos (Honey Locust).png',
    },
    {
      name: 'Golden Legume Tree - Desmodium Umbellatum Aurea or Neon Legume',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/newplants/Golden Legume Tree (Desmodium unbellatum aurea or Neon Legume).png',
    },
    {
      name: 'Heliconia Plant - Heliconia Psittacorum',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/newplants/Heliconia plant - Heliconia psittacorum.png',
    },


    {
      name: 'Heliconia Psittacorum - Parrot Flower',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/newplants/Heliconia psittacorum (Parrot Flower).png',
    },
    {
      name: 'Indian Almond Tree - Terminalia Catappa',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/newplants/Indian Almond tree(Terminalia catappa).png',
    },
    {
      name: 'Jamun Fruit - Java Plum or Black Plum',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/newplants/Jamun fruit, also known as Java plum or black plum.png',
    },
    {
      name: 'Jamun Plant - Java Plum or Black Plum (Syzygium Cumini)',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/newplants/Jamun plant,Java plum or Black plum.Scientific name is Syzygium cumini.png',
    },
    {
      name: 'Kaffir Lime - Citrus Hystrix',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/newplants/Kaffir lime (Citrus hystrix) plant.png',
    },
    {
      name: 'Kousa Dogwood Tree - Japanese Dogwood or Chinese Dogwood',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/newplants/Kousa Dogwood tree(Japanese Dogwood or Chinese Dogwood).png',
    },
    {
      name: 'Loropetalum - Chinese Fringe Flower',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/newplants/Loropetalum - Chinese Fringe Flower.png',
    },
    {
      name: 'Madhu Kamini Plant - Orange Jasmine (Murraya Paniculata)',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/newplants/Madhu Kamini plant, also known as Orange Jasmine or Murraya paniculata.png',
    },
    {
      name: 'Melia Dubia - Malabar Neem',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/newplants/Melia Dubia, also known as Malabar Neem.png',
    },
    {
      name: 'Mosambi Plant - Sweet Lime (Citrus Limetta)',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/newplants/Mosambi plant or sweet lime (Citrus limetta).png',
    },
    {
      name: 'Murraya Paniculata - Orange Jasmine, Orange Jessamine, or Mock Orange',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/newplants/Murraya paniculata(orange jasmine, orange jessamine, or mock orange).png',
    },

    {
      name: 'Natal Mahogany - Trichilia Dregeana',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/newplants/Natal Mahogany also known as Trichilia dregeana.png',
    },
    {
      name: 'Parrot’s Beak - Parakeet Flower or False Bird-of-Paradise',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/newplants/Parrots Beak, Parakeet Flower, or False Bird-of-Paradise.png',
    },
    {
      name: 'Plant Image - Unknown (pexels-kellie-churchman)',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/newplants/pexels-kellie-churchman-1001682.png',
    },
    {
      name: 'Pink Ball Tree - Tropical Hydrangea',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/newplants/Pink ball tree or tropical hydrangea 2.png',
    },
    {
      name: 'Pink Ball Tree - Tropical Hydrangea',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/newplants/Pink ball tree or tropical hydrangea.png',
    },
    {
      name: 'Pink Trumpet Tree - Tabebuia Rosea',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/newplants/Pink Trumpet Tree(Tabebuia rosea).png',
    },
    {
      name: 'Pisonia Alba - Lettuce Tree or Birdcatcher Tree',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/newplants/Pisonia alba plant, also known as the Lettuce Tree or Birdcatcher Tree.png',
    },
    {
      name: 'Plum Pine - Podocarpus Macrophyllus',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/newplants/Plum Pine, also known as Podocarpus macrophyllus.png',
    },
    {
      name: 'Plumeria - Frangipani or Champa',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/newplants/Plumeria plant - Frangipani or Champa 2.png',
    },
    {
      name: 'Plumeria - Frangipani or Champa',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/newplants/Plumeria plant - Frangipani or Champa.png',
    },
    {
      name: 'Plumeria Rubra - Red Frangipani',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/newplants/Plumeria rubra plant - Red Frangipani.png',
    },
    {
      name: 'Podocarpus Elatus - Illawarra Plum, Brown Pine, or Plum Pine',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/newplants/Podocarpus elatus(Illawarra Plum, Brown Pine, or Plum Pine).png',
    },
    {
      name: 'Psidium Guajava - Guava',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Fruit',
      city: 'Visakhapatnam',
      image: '../../../assets/newplants/Psidium guajava.png',
    },
    {
      name: 'Red Sandalwood - Pterocarpus Santalinus',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Timber',
      city: 'Visakhapatnam',
      image: '../../../assets/newplants/Red Sandalwood plant or Pterocarpus santalinus.png',
    },
    {
      name: 'Sea Grape Tree - Coccoloba Uvifera',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Coastal',
      city: 'Visakhapatnam',
      image: '../../../assets/newplants/Sea Grape tree, also known as Coccoloba uvifera.png',
    },
    {
      name: 'Silk Floss Tree - Ceiba Speciosa (formerly Chorisia Speciosa)',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Ornamental',
      city: 'Visakhapatnam',
      image: '../../../assets/newplants/Silk Floss Tree - Ceiba speciosa (formerly Chorisia speciosa).png',
    },
    {
      name: 'Sterculia Apetala - Panama Tree or Tropical Almond Tree',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/newplants/Sterculia apetala tree, also known as the Panama Tree or the Tropical Almond Tree..png',
    },
    {
      name: 'Sweetsop or Custard Apple - Annona Squamosa',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Fruit',
      city: 'Visakhapatnam',
      image: '../../../assets/newplants/sweetsop or custard apple (Annona squamosa.png',
    },
    {
      name: 'Tabebuia Rosea - Pink Trumpet Tree or Rosy Trumpet Tree',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Ornamental',
      city: 'Visakhapatnam',
      image: '../../../assets/newplants/Tabebuia rosea tree(Pink Trumpet Tree or Rosy Trumpet Tree).png',
    },
    {
      name: 'Terminalia Mantalu - Madagascar Almond or Umbrella Tree',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/newplants/Terminalia mantalu - Madagascar Almond or Umbrella Tree.png',
    },
    {
      name: 'Ti Plant - Hawaiian Ti Plant or Good-Luck Plant',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Ornamental',
      city: 'Visakhapatnam',
      image: '../../../assets/newplants/Ti plant_Hawaiian Ti Plant or Good-Luck Plant.png',
    },
    {
      name: 'Yucca Gigantea - Spineless Yucca or Soft-Tip Yucca',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/newplants/Yucca gigantea(spineless yucca or soft-tip yucca).png',
    },
    {
      name: 'Adansonia Digitata - Baobab (Exotic)',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Exotic',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped1/Adonsonia-digitata---Exotic.png',
    },

    {
      name: 'Alpinia Zerumbet Variegated - Indoor',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Indoor',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped1/Alpinia-zerumbeta-variegated-- Indoor.png',
    },
    {
      name: 'Apollo Ficus',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped1/Apollo-ficus.png',
    },
    {
      name: 'Areca Palm',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Palm',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped1/Areca-plam.png',
    },
    {
      name: 'Bird of Paradise - Indoor Variant',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Indoor',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped1/Bird-of-paradise---Indoor-variant.png',
    },
    {
      name: 'Boston Fern - Indoor Variant',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Indoor',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped1/Bostern-fern---indore-variant.png',
    },
    {
      name: 'Brassica - Shaded Variant',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Shaded',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped1/Brassica---Shaded-variant.png',
    },
    {
      name: 'Ceylon Coconut',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Fruit',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped1/Ceelone-coconut.png',
    },
    {
      name: 'Champion Palm - Palm Variant',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Palm',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped1/Champion-palm---Palm-variant.png',
    },
    {
      name: 'Christmas Tree - Shaded Variant',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped1/Christmas-tree---Shaded-variant.png',
    },
    {
      name: 'Desi Nuda Bonsai',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Bonsai',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped1/Desi-Nuda-Bonsai.png',
    },
    {
      name: 'Dwarf Chinese Pink Heliconia - Flower Variant',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Flower',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped1/Dwarf-Chinese-pink-heliconia---flower variant.png',
    },
    {
      name: 'Dwarf Eugenia - Exotic',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Exotic',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped1/Dwarf-Eugenia---Exotic.png',
    },
    {
      name: 'Ficus Lyrata - Indoor Variant',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Indoor',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped1/Ficus-lyrata---Indoor-variant.png',
    },


    {
      name: 'Fishtail Palm',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Palm',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped1/Fishtail-palm.png',
    },
    {
      name: 'Foxtail Palm - Palm Variant',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Palm',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped1/Foxtail-palm---palm-variant.png',
    },
    {
      name: 'Furcraea - Exotic',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Exotic',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped1/Furcuria---Exotic.png',
    },
    {
      name: 'Golden Manila Palm',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Palm',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped1/Golden-Manila-palm.png',
    },
    {
      name: 'Grand Palm',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Palm',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped1/Grands-palm.png',
    },
    {
      name: 'Kentia - Palm Variant',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Palm',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped1/Kentia---palm-variant.png',
    },
    {
      name: 'Kentia Palm',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Palm',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped1/Kentia-palm.png',
    },
    {
      name: 'Lawn Grass',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Grass',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped1/Lawn-grass.png',
    },
    {
      name: 'London Pine - Exotic',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Exotic',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped1/London-pine---Exotic.png',
    },
    {
      name: 'Lovely Ficus Cone - Exotic',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Exotic',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped1/Lovely-ficus-cone---Exotic.png',
    },
    {
      name: 'Mahatma Plant',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped1/Mahatma.png',
    },
    {
      name: 'Malpighia Balls & Cones',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped1/Malfigia-balls,cones.png',
    },

    {
      name: 'Mango Banginapalli',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped1/Mango-banginapalli.png',
    },
    {
      name: 'Manila Palm',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped1/Manila-Palm.png',
    },
    {
      name: 'Monstera Indoor',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped1/Monestra---Indoor.png',
    },
    {
      name: 'Multicolor Bougainvillea',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped1/Multicolor-Bougainvillea.png',
    },
    {
      name: 'Multiplex Bamboo',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped1/Multiplex-bamboo.png',
    },
    {
      name: 'Murraya Exotica Flower Variant',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped1/Murraya-Exotica---Flower-variant.png',
    },
    {
      name: 'New Golden Bamboo',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped1/New-Golden-bamboo.png',
    },
    {
      name: 'Nuda Ficus Cone Exotic',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped1/Nuda-ficus-cone---Exotic.png',
    },
    {
      name: 'Ornamental Banana',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped1/Ornamental-banana.png',
    },
    {
      name: 'Petra Crotons',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped1/Petra-croutons.png',
    },
    {
      name: 'Philodendron Selloum Indoor Variant',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped1/Philodendrom-sellum---Indoor-variant.png',
    },

    {
      name: 'Philodendron Xanadu Indoor',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped1/Philodendron-Xanadu---Indoor.png',
    },
    {
      name: 'Phoenix Palm',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped1/Phonex-palm.png',
    },
    {
      name: 'Pink Ball Tree - Flowering Tree',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped1/Pink-ball-tree---Flowering tree.png',
    },
    {
      name: 'Pisonia Alba',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped1/pisonia-alba.png',
    },
    {
      name: 'Plumeria America Dwarf - Flower Variant',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped1/Plumeria-America-Dwarf---Flower-variant.png',
    },
    {
      name: 'Plumeria Pudica - Flower Variant',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped1/Plumeria-pudica---Flower-variant.png',
    },
    {
      name: 'Pong Pong',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped1/pong-pong.png',
    },
    {
      name: 'Rain Tree',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped1/Rain-tree.png',
    },
    {
      name: 'Raphis Palm - Shaded and Palm Variant',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped1/Raphis-palm---Shaded-and-palm-variant.png',
    },
    {
      name: 'Red Ginger - Flower Variant',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped1/Red-ginger---Flower-variant.png',
    },
    {
      name: 'Ryder Machira - Exotic',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped1/Ryder-machira---Exotic.png',
    },
    {
      name: 'Sannangy Coconut',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped1/Sannangy-coconut.png',
    },
    {
      name: 'Silver Yucca - Exotic Variant',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped1/Silver-yucca---Exotic-variant.png',
    },
    {
      name: 'Supari Palm - Palm Variant',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped1/Supari-palm---palm-variant.png',
    },
    {
      name: 'Terminalia Variegated - Exotic',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped1/Terminalia-variegated---Exotic.png',
    },
    {
      name: 'Traveler Palm',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped1/Travelar-palm.png',
    },
    {
      name: 'Triangular Palm',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped1/Triangular-palm.png',
    },
    {
      name: 'Washingtonia Palm',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped1/Washingtonia-palm.png',
    },
    {
      name: 'Alstonia Scholaris Plant (Blackboard Tree or Devil Tree)',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped3/Alstonia scholaris plant(Blackboard Tree or Devil Tree).png',
    },

    {
      name: 'Areca Palm (Butterfly Palm or Golden Cane Palm)',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped3/areca palm( butterfly palm or golden cane palm).png',
    },
    {
      name: 'Artabotrys Hexapetalus (Hari Champa or Manoranjitham)',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped3/Artabotrys hexapetalus plant, also known as Hari Champa or Manoranjitham..png',
    },
    {
      name: 'Cassava Plant - Manihot Esculenta',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped3/Cassava plant - Manihot esculenta.png',
    },
    {
      name: 'Cassia Fistula Tree - Golden Shower Tree',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped3/Cassia fistula tree - Golden Shower Tree.png',
    },
    {
      name: 'Cerbera Odollam (Suicide Tree or Pong-Pong)',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped3/Cerbera odollam, also called the suicide tree or pong-pong..png',
    },
    {
      name: 'Citrus Limon (Lemon Tree)',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped3/Citrus limon.png',
    },
    {
      name: 'Cordia Sebestena (Geiger Tree)',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped3/Cordia sebestena, also known as the Geiger tree.png',
    },
    {
      name: 'Cordyline Fruticosa',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped3/Cordyline fruticosa.png',
    },
    {
      name: 'Cycas Revoluta - Sago Palm or King Sago Palm',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped3/Cycas revoluta - Sago Palm or King Sago Palm.png',
    },
    {
      name: 'Dracaena Marginata Tricolor (Dragon Tree or Madagascar Dragon Tree)',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped3/Dracaena marginata Tricolor  Dragon Tree or Madagascar Dragon Tree.png',
    },
    {
      name: 'Ensete Ventricosum (Ethiopian Banana, Abyssinian Banana, or False Banana)',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped3/Ensete ventricosum - Ethiopian banana, Abyssinian banana, or False Banana.png',
    },
    {
      name: 'Fern Tree (Filicium Decipiens)',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped3/Fern Tree( Filicium decipiens).png',
    },
    {
      name: 'Ficus Auriculata (Roxburgh Fig or Elephant Ear Fig Tree)',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped3/Ficus auriculata, Roxburgh fig or Elephant Ear Fig Tree..png',
    },
    {
      name: 'Ficus Nuda Multi Head Plant',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped3/Ficus Nuda Multi Head plant.png',
    },
    {
      name: 'Garcinia Subelliptica (Happiness Tree)',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped3/Garcinia subelliptica or Happiness Tree.png',
    },


    {
      name: 'Gleditsia Triacanthos (Honey Locust)',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped3/Gleditsia triacanthos (Honey Locust).png',
    },
    {
      name: 'Golden Legume Tree (Desmodium Umbellatum Aurea or Neon Legume)',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped3/Golden Legume Tree (Desmodium unbellatum aurea or Neon Legume).png',
    },
    {
      name: 'Heliconia Plant - Heliconia Psittacorum',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped3/Heliconia plant - Heliconia psittacorum.png',
    },
    {
      name: 'Heliconia Psittacorum (Parrot Flower)',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped3/Heliconia psittacorum (Parrot Flower).png',
    },
    {
      name: 'Indian Almond Tree (Terminalia Catappa)',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped3/Indian Almond tree(Terminalia catappa).png',
    },
    {
      name: 'Jamun Fruit (Java Plum or Black Plum)',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped3/Jamun fruit, also known as Java plum or black plum.png',
    },
    {
      name: 'Jamun Plant (Java Plum or Black Plum) - Syzygium Cumini',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped3/Jamun plant,Java plum or Black plum.Scientific name is Syzygium cumini.png',
    },
    {
      name: 'Kaffir Lime (Citrus Hystrix)',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped3/Kaffir lime (Citrus hystrix) plant.png',
    },
    {
      name: 'Kousa Dogwood Tree (Japanese Dogwood or Chinese Dogwood)',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped3/Kousa Dogwood tree(Japanese Dogwood or Chinese Dogwood).png',
    },
    {
      name: 'Loropetalum - Chinese Fringe Flower',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped3/Loropetalum - Chinese Fringe Flower.png',
    },
    {
      name: 'Madhu Kamini (Orange Jasmine or Murraya Paniculata)',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped3/Madhu Kamini plant, also known as Orange Jasmine or Murraya paniculata.png',
    },
    {
      name: 'Melia Dubia (Malabar Neem)',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped3/Melia Dubia, also known as Malabar Neem.png',
    },
    {
      name: 'Mosambi Plant (Sweet Lime or Citrus Limetta)',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped3/Mosambi plant or sweet lime (Citrus limetta).png',
    },
    {
      name: 'Murraya Paniculata (Orange Jasmine, Orange Jessamine, or Mock Orange)',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped3/Murraya paniculata(orange jasmine, orange jessamine, or mock orange).png',
    },
    {
      name: 'Natal Mahogany (Trichilia Dregeana)',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped3/Natal Mahogany also known as Trichilia dregeana.png',
    },
    {
      name: 'Parrot’s Beak (Parakeet Flower or False Bird-of-Paradise)',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped3/Parrots Beak, Parakeet Flower, or False Bird-of-Paradise.png',
    },
    {
      name: 'Unknown Plant - Pexels Kellie Churchman',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped3/pexels-kellie-churchman-1001682.png',
    },


    {
      name: 'Pink Ball Tree or Tropical Hydrangea',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped3/Pink ball tree or tropical hydrangea 2.png',
    },
    {
      name: 'Pink Ball Tree or Tropical Hydrangea',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped3/Pink ball tree or tropical hydrangea.png',
    },
    {
      name: 'Pink Trumpet Tree (Tabebuia Rosea)',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped3/Pink Trumpet Tree(Tabebuia rosea).png',
    },
    {
      name: 'Pink Trumpet Tree (Tabebuia Rosea)',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped3/Pink Trumpet Tree(Tabebuia rosea).png',
    },
    {
      name: 'Pisonia Alba (Lettuce Tree or Birdcatcher Tree)',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped3/Pisonia alba plant, also known as the Lettuce Tree or Birdcatcher Tree.png',
    },
    {
      name: 'Plum Pine (Podocarpus Macrophyllus)',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped3/Plum Pine, also known as Podocarpus macrophyllus.png',
    },
    {
      name: 'Plumeria (Frangipani or Champa)',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped3/Plumeria plant - Frangipani or Champa 2.png',
    },
    {
      name: 'Plumeria (Frangipani or Champa)',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped3/Plumeria plant - Frangipani or Champa.png',
    },
    {
      name: 'Plumeria Rubra (Red Frangipani)',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped3/Plumeria rubra plant - Red Frangipani.png',
    },
    {
      name: 'Podocarpus Elatus (Illawarra Plum, Brown Pine, or Plum Pine)',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped3/Podocarpus elatus(Illawarra Plum, Brown Pine, or Plum Pine).png',
    },
    {
      name: 'Psidium Guajava (Guava Plant)',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped3/Psidium guajava.png',
    },
    {
      name: 'Red Sandalwood (Pterocarpus Santalinus)',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped3/Red Sandalwood plant or Pterocarpus santalinus.png',
    },


    {
      name: 'Sea Grape Tree (Coccoloba Uvifera)',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped3/Sea Grape tree, also known as Coccoloba uvifera.png',
    },
    {
      name: 'Silk Floss Tree (Ceiba Speciosa)',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped3/Silk Floss Tree - Ceiba speciosa (formerly Chorisia speciosa).png',
    },
    {
      name: 'Sterculia Apetala (Panama Tree or Tropical Almond Tree)',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped3/Sterculia apetala tree, also known as the Panama Tree or the Tropical Almond Tree..png',
    },
    {
      name: 'Sweetsop (Annona Squamosa) - Custard Apple',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped3/sweetsop or custard apple (Annona squamosa.png',
    },
    {
      name: 'Tabebuia Rosea (Pink Trumpet Tree or Rosy Trumpet Tree)',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped3/Tabebuia rosea tree(Pink Trumpet Tree or Rosy Trumpet Tree).png',
    },
    {
      name: 'Terminalia Mantalu (Madagascar Almond or Umbrella Tree)',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped3/Terminalia mantalu - Madagascar Almond or Umbrella Tree.png',
    },
    {
      name: 'Ti Plant (Hawaiian Ti Plant or Good-Luck Plant)',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped3/Ti plant_Hawaiian Ti Plant or Good-Luck Plant.png',
    },
    {
      name: 'Yucca Gigantea (Spineless Yucca or Soft-Tip Yucca)',
      price: (Math.random() * 50 + 10).toFixed(2),
      category: 'Decorative',
      city: 'Visakhapatnam',
      image: '../../../assets/cropped3/Yucca gigantea(spineless yucca or soft-tip yucca).png',
    }
  ];



  get filteredPlants() {
    return this.plants.filter(
      (plant) =>
        (!this.searchQuery || plant.name.toLowerCase().includes(this.searchQuery.toLowerCase())) &&
        (!this.priceRange || +plant.price <= this.priceRange) &&
        (Object.values(this.selectedCities).every((val) => !val) || this.selectedCities[plant.city]) &&
        (Object.values(this.selectedTypes).every((val) => !val) || this.selectedTypes[plant.category]) &&
        (this.selectedCategory === 'All' || plant.category === this.selectedCategory) // Show all if "All" is selected
    );
  }

  openWhatsAppPopup(plant: any) {
    this.plantToSendPDF = plant;  // Store the plant object to generate PDF
    this.whatsAppModalVisible = true;
  }

  closeWhatsAppPopup() {
    this.whatsAppModalVisible = false;
    this.whatsAppNumber = '';
  }

  sendPDFToWhatsApp() {
    if (!this.whatsAppNumber) {
      alert('Please enter a valid WhatsApp number.');
      return;
    }

    // Generate PDF
    const doc = new jsPDF();
    doc.text(`Plant Details: ${this.plantToSendPDF.name}`, 10, 10);
    doc.text(`Price: $${this.plantToSendPDF.price}`, 10, 20);
    doc.save(`${this.plantToSendPDF.name}.pdf`);

    // Send PDF to WhatsApp (via API or a link)
    this.sendWhatsAppMessage(this.whatsAppNumber, `${this.plantToSendPDF.name}.pdf`);

    this.closeWhatsAppPopup();
  }

  sendWhatsAppMessage(phoneNumber: string, pdfName: string) {
    const message = `Here is the PDF for the plant: ${pdfName}.`;

    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  }
  filterByCategory(category: string) {
    this.selectedCategory = category;
    if (category === 'All') {
      this.selectedTypes = {};
    } else {
      this.selectedTypes = { [category]: true };
    }
  }

  togglePriceFilter() {
    this.priceFilterVisible = !this.priceFilterVisible;
  }

  toggleCityFilter() {
    this.cityFilterVisible = !this.cityFilterVisible;
  }

  toggleTypeFilter() {
    this.typeFilterVisible = !this.typeFilterVisible;
  }
}
