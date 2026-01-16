import { Component, OnInit, OnDestroy, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent implements OnInit, OnDestroy {
  isVisible: boolean = false;
  isScrolled: boolean = false;
  currentLanguage: string = 'pt';

  menuItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'Sobre' },
    { id: 'skills', label: 'Habilidades' },
    { id: 'projects', label: 'Projetos' },
    { id: 'experiences', label: 'Experiências' },
    { id: 'contact', label: 'Contato' }
  ];

  ngOnInit(): void {
    this.checkScrollPosition();
  }

  ngOnDestroy(): void {
    // Cleanup se necessário
  }

  @HostListener('window:scroll', ['$event'])
  onWindowScroll(): void {
    this.checkScrollPosition();
  }

  private checkScrollPosition(): void {
    const homeSection = document.getElementById('home');
    if (!homeSection) {
      this.isVisible = true;
      this.isScrolled = window.scrollY > 50;
      return;
    }

    const homeRect = homeSection.getBoundingClientRect();
    const scrollY = window.scrollY || window.pageYOffset;
    
    // Mostra o header quando começar a sair da área da home
    // Usa um threshold de 70% da altura da home ou quando a home sair da viewport
    const homeHeight = homeSection.offsetHeight;
    const threshold = homeHeight * 0.7;
    
    this.isVisible = scrollY > threshold || homeRect.bottom < 100;
    this.isScrolled = scrollY > 50;
  }

  scrollToSection(sectionId: string): void {
    const element = document.getElementById(sectionId);
    if (element) {
      const headerHeight = 80; // Altura aproximada do header
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerHeight;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  }

  downloadCV(): void {
    // Implementar lógica de download do CV
    console.log('Download CV');
    // window.open('/assets/cv.pdf', '_blank');
  }

  toggleLanguage(): void {
    this.currentLanguage = this.currentLanguage === 'pt' ? 'en' : 'pt';
    // Implementar lógica de mudança de idioma
    console.log('Language changed to:', this.currentLanguage);
  }
}
