import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProjectComponent } from './project/project.component';

export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  images: string[];
  siteUrl?: string;
  githubUrl?: string;
  linkedinUrl?: string;
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, ProjectComponent],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss',
})
export class ProjectsComponent implements OnInit, OnDestroy {
  projects: Project[] = [
    {
      id: '1',
      title: 'Projeto 1',
      description:
        'But I must explain to you how all this mistaken idea of denouncing pleasure and praising pain was born and I will give you a complete account of the system, and expound the actual teachings of the great explorer of the truth, the master-builder of human happiness. No one rejects, dislikes, or avoids pleasure itself, because it is pleasure, but because those who do not know how to pursue pleasure rationally encounter consequences that are extremely painful. Nor again is there anyone who loves or pursues or desires to obtain pain of itself, because it is pain, but because occasionally circumstances occur in which toil and pain can procure him some great pleasure. To take a trivial example, which of us ever undertakes laborious physical exercise, except to obtain some advantage from it? But who has any right to find fault with a man who chooses to enjoy a pleasure that has no annoying consequences, or one who avoids a pain that produces no resultant pleasure?',
      technologies: ['Angular', 'TypeScript', 'CSS', 'Node.js'],
      images: [
        '/assets/images/img1.jpg',
        '/assets/images/img2.jpg',
        '/assets/images/img3.jpg',
      ],
      siteUrl: 'https://example.com',
      githubUrl: 'https://github.com/user/project1',
      linkedinUrl: 'https://linkedin.com/posts/example',
    },
    {
      id: '2',
      title: 'Projeto 2',
      description:
        'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse.',
      technologies: ['React', 'JavaScript', 'HTML', 'MongoDB'],
      images: [
        '/assets/images/img4.jpg',
      ],
      githubUrl: 'https://github.com/user/project2',
    },
    {
      id: '3',
      title: 'Projeto 3',
      description:
        'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.',
      technologies: ['Vue', 'Node.js', 'MongoDB', 'Express'],
      images: [
        'https://via.placeholder.com/800x600/1a1a1a/f5f5f5?text=Project+3',
        'https://via.placeholder.com/800x600/2a2a2a/f5f5f5?text=Image+2',
        'https://via.placeholder.com/800x600/3a3a3a/f5f5f5?text=Image+3',
      ],
      siteUrl: 'https://example2.com',
      githubUrl: 'https://github.com/user/project3',
    },
    {
      id: '4',
      title: 'Projeto 4',
      description:
        'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam.',
      technologies: ['Angular', 'Firebase', 'Tailwind CSS'],
      images: [
        'https://via.placeholder.com/800x600/1a1a1a/f5f5f5?text=Project+4',
      ],
      linkedinUrl: 'https://linkedin.com/posts/example2',
    },
    {
      id: '5',
      title: 'Projeto 5',
      description:
        'Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores.',
      technologies: ['React', 'Next.js', 'TypeScript', 'Prisma'],
      images: [
        'https://via.placeholder.com/800x600/1a1a1a/f5f5f5?text=Project+5',
        'https://via.placeholder.com/800x600/2a2a2a/f5f5f5?text=Image+2',
      ],
      siteUrl: 'https://example3.com',
      githubUrl: 'https://github.com/user/project5',
    },
  ];

  currentIndex: number = 0;
  isTransitioning: boolean = false;
  isHovering: boolean = false;

  // Autoplay
  private autoSlideInterval: any = null;
  private autoplayDelay: number = 5000; // 5 segundos
  private cooldownTimeout: any = null;
  private cooldownDuration: number = 10000; // 10 segundos
  private isInCooldown: boolean = false;

  // Para loop infinito: duplicar projetos no início e fim
  get displayProjects(): Project[] {
    if (this.projects.length === 0) return [];
    if (this.projects.length === 1) {
      // Se só tem 1 projeto, duplica 3 vezes para criar efeito de loop
      return [...this.projects, ...this.projects, ...this.projects];
    }
    if (this.projects.length === 2) {
      // Se tem 2, duplica para ter pelo menos 3
      return [...this.projects, ...this.projects];
    }
    // Adiciona clones no início e fim para loop infinito
    const lastTwo = this.projects.slice(-2);
    const firstTwo = this.projects.slice(0, 2);
    return [
      ...lastTwo.map((p, i) => ({ ...p, id: `clone-end-${i}` })),
      ...this.projects,
      ...firstTwo.map((p, i) => ({ ...p, id: `clone-start-${i}` })),
    ];
  }

  get realCurrentIndex(): number {
    return this.getRealProjectIndex(this.currentIndex);
  }

  ngOnInit(): void {
    // Inicia no primeiro projeto real (após os clones iniciais)
    if (this.projects.length > 2) {
      this.currentIndex = 2; // Após 2 clones iniciais
    } else if (this.projects.length === 2) {
      this.currentIndex = 2; // Após 2 clones iniciais (que são os 2 projetos duplicados)
    } else if (this.projects.length === 1) {
      this.currentIndex = 1; // Após 1 clone inicial (no meio dos 3)
    } else {
      this.currentIndex = 0;
    }
    this.startAutoSlide();
  }

  ngOnDestroy(): void {
    this.stopAutoSlide();
    this.clearCooldown();
  }

  // ========== AUTOPLAY ==========
  startAutoSlide(): void {
    if (this.autoSlideInterval || this.projects.length <= 1) return;

    this.autoSlideInterval = setInterval(() => {
      if (!this.isHovering && !this.isTransitioning && !this.isInCooldown) {
        this.nextProject(true);
      }
    }, this.autoplayDelay);
  }

  stopAutoSlide(): void {
    if (this.autoSlideInterval) {
      clearInterval(this.autoSlideInterval);
      this.autoSlideInterval = null;
    }
  }

  startCooldown(): void {
    this.isInCooldown = true;
    this.clearCooldown();

    this.cooldownTimeout = setTimeout(() => {
      this.isInCooldown = false;
      // Se não estiver com hover, reinicia autoplay
      if (!this.isHovering) {
        this.startAutoSlide();
      }
    }, this.cooldownDuration);
  }

  clearCooldown(): void {
    if (this.cooldownTimeout) {
      clearTimeout(this.cooldownTimeout);
      this.cooldownTimeout = null;
    }
  }

  // ========== NAVEGAÇÃO ==========
  nextProject(isAutoplay: boolean = false): void {
    if (this.isTransitioning || this.projects.length === 0) return;

    if (!isAutoplay) {
      // Navegação manual: para autoplay e inicia cooldown
      this.stopAutoSlide();
      this.startCooldown();
    }

    this.isTransitioning = true;
    this.currentIndex++;

    const displayProjects = this.displayProjects;
    // Se chegou no final dos clones (depois do último projeto real)
    // Com 1 card por vez, precisamos verificar se passou dos projetos reais
    let threshold: number;
    if (this.projects.length > 2) {
      threshold = this.projects.length + 2 - 1; // Último projeto real
    } else if (this.projects.length === 2) {
      threshold = 4 - 1; // Último projeto real (índice 3)
    } else if (this.projects.length === 1) {
      threshold = 3 - 1; // Último projeto real (índice 2)
    } else {
      threshold = displayProjects.length - 1;
    }

    if (this.currentIndex > threshold) {
      setTimeout(() => {
        this.isTransitioning = false;
        // Pula para o primeiro projeto real (após os clones iniciais)
        if (this.projects.length > 2) {
          this.currentIndex = 2;
        } else if (this.projects.length === 2) {
          this.currentIndex = 2;
        } else if (this.projects.length === 1) {
          this.currentIndex = 1;
        } else {
          this.currentIndex = 0;
        }
      }, 600);
    } else {
      setTimeout(() => {
        this.isTransitioning = false;
      }, 600);
    }
  }

  prevProject(): void {
    if (this.isTransitioning || this.projects.length === 0) return;

    // Navegação manual: para autoplay e inicia cooldown
    this.stopAutoSlide();
    this.startCooldown();

    this.isTransitioning = true;
    this.currentIndex--;

    // Se chegou antes dos clones (antes do primeiro projeto real)
    const threshold =
      this.projects.length === 1 ? 1 : this.projects.length === 2 ? 2 : 2;
    if (this.currentIndex < threshold) {
      setTimeout(() => {
        this.isTransitioning = false;
        // Pula para o último projeto real (antes dos clones finais)
        const displayProjects = this.displayProjects;
        if (this.projects.length === 1) {
          this.currentIndex = 1; // No meio dos 3
        } else if (this.projects.length === 2) {
          this.currentIndex = 3; // Último projeto real (índice 3 de 4)
        } else {
          this.currentIndex = displayProjects.length - 3; // Último projeto real
        }
      }, 600);
    } else {
      setTimeout(() => {
        this.isTransitioning = false;
      }, 600);
    }
  }

  goToProject(index: number): void {
    if (
      this.isTransitioning ||
      this.projects.length === 0 ||
      index < 0 ||
      index >= this.projects.length
    )
      return;

    // Navegação manual: para autoplay e inicia cooldown
    this.stopAutoSlide();
    this.startCooldown();

    let targetIndex: number;
    if (this.projects.length > 2) {
      targetIndex = index + 2; // Após 2 clones iniciais
    } else if (this.projects.length === 2) {
      targetIndex = index + 2; // Após 2 clones iniciais
    } else if (this.projects.length === 1) {
      targetIndex = 1; // No meio dos 3
    } else {
      targetIndex = index;
    }

    if (targetIndex !== this.currentIndex) {
      this.isTransitioning = true;
      this.currentIndex = targetIndex;
      setTimeout(() => {
        this.isTransitioning = false;
      }, 600);
    }
  }

  // ========== HELPERS ==========
  getRealProjectIndex(displayIndex: number): number {
    if (this.projects.length === 0) return 0;
    if (this.projects.length === 1) {
      // Com 1 projeto, displayProjects tem 3 cópias, todos são o mesmo projeto
      return 0;
    }
    if (this.projects.length === 2) {
      // Com 2 projetos, displayProjects tem [proj1, proj2, proj1, proj2]
      // Índices 0,1 são clones iniciais, 2,3 são projetos reais
      if (displayIndex < 2) {
        return displayIndex; // Clones iniciais são os mesmos que os reais
      }
      return displayIndex - 2; // Projetos reais
    }
    // Com 3+ projetos
    // Se está nos clones iniciais (últimos 2 projetos)
    if (displayIndex < 2) {
      return this.projects.length - 2 + displayIndex;
    }
    // Se está nos projetos reais (meio)
    if (displayIndex >= 2 && displayIndex < this.projects.length + 2) {
      return displayIndex - 2;
    }
    // Se está nos clones finais (primeiros 2 projetos)
    return displayIndex - this.projects.length - 2;
  }

  // ========== HOVER HANDLERS ==========
  onCarouselMouseEnter(): void {
    this.isHovering = true;
    this.stopAutoSlide();
    // Pausa cooldown enquanto hover
    this.clearCooldown();
  }

  onCarouselMouseLeave(): void {
    this.isHovering = false;
    // Se não estiver em cooldown, reinicia autoplay
    if (!this.isInCooldown) {
      this.startAutoSlide();
    } else {
      // Reinicia cooldown do zero quando sair do hover
      this.startCooldown();
    }
  }
}
