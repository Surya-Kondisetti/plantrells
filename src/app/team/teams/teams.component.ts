import { Component } from '@angular/core';

@Component({
  selector: 'app-teams',
  templateUrl: './teams.component.html',
  styleUrls: ['./teams.component.css']
})
export class TeamsComponent {

  details = [
    {
      src: '../../../assets/team/siva.png',
      alt: 'profile1',
      title: 'G Siva Nagu',
      desc: "Siva, a passionate horticulturist, brings expertise in plant cultivation and garden design, shaping our nursery with sustainable practices.",
      specialist: "Horticulture Specialist"
    },
    {
      src: '../../../assets/team/naveen.png',
      alt: 'profile1',
      title: 'N Naveen Raja',
      desc: "Naveen's expertise in plant breeding and propagation ensures a diverse, healthy collection. His innovative approach drives quality and growth.",
      specialist: "Plant Scientist & Researcher"
    }
    ,
    {
      src: '../../../assets/team/ravi.png',
      alt: 'profile1',
      title: 'G Ravi Kumar',
      desc: "Ravi’s artistic vision turns plants into stunning landscapes, blending creativity and precision to enhance every project.",
      specialist: "Landscape Architect"
    }
    ,
    {
      src: '../../../assets/team/ali.png',
      alt: 'profile1',
      title: 'SK Ahmmadali',
      desc: "Ahmmadali’s expertise in business management ensures Plantrella runs smoothly, with strategic planning keeping our supply chain efficient and customers satisfied.",
      specialist: "Business Operations Expert"
    },
    {
      src: '../../../assets/team/naze.png',
      alt: 'profile1',
      title: 'Md Nazeeruddin',
      desc: "Nazeeruddin’s dedication to customer satisfaction fosters loyalty with his friendly service. Together, the founders have built *Plantrella* into a thriving hub for plants, landscaping, and excellence.",
      specialist: "Customer Relations & Sales Expert"
    }

  ]
}
