import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PersonaCardComponent } from '../persona-card/persona-card.component';

interface ContactItem {
  type: 'email' | 'linkedin' | 'github' | 'location' | 'availability';
  label: string;
  value: string;
  value2?: string;
  icon: string;
  link?: string;
}

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, PersonaCardComponent],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss'
})
export class ContactComponent {
  contactItems: ContactItem[] = [
    {
      type: 'email',
      label: 'Email',
      value: 'seu.email@gmail.com',
      icon: 'email',
      link: 'mailto:seu.email@gmail.com'
    },
    {
      type: 'linkedin',
      label: 'LinkedIn',
      value: 'Seu Nome',
      icon: 'linkedin',
      link: 'https://linkedin.com/in/seu-perfil'
    },
    {
      type: 'github',
      label: 'GitHub',
      value: '@seuusername',
      icon: 'github',
      link: 'https://github.com/seuusername'
    },
    {
      type: 'location',
      label: 'Localização',
      value: 'Seu Estado, Brasil',
      value2: 'Remoto para o Mundo',
      icon: 'location'
    },
    {
      type: 'availability',
      label: 'Disponibilidade',
      value: 'Disponível para projetos freelance',
      value2: 'Disponível para atuar presencial em qualquer lugar',
      icon: 'calendar'
    }
  ];

  getIconPath(icon: string): string {
    const icons: { [key: string]: string } = {
      email: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z',
      linkedin: 'M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z M4 6a2 2 0 100-4 2 2 0 000 4z',
      github: 'M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22',
      location: 'M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z',
      calendar: 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z'
    };
    return icons[icon] || '';
  }
}
