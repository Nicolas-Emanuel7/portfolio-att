import { Component, Input, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Project } from '../projects.component';
import { MiniIconCardComponent } from '../../mini-icon-card/mini-icon-card.component';

@Component({
  selector: 'app-project',
  standalone: true,
  imports: [CommonModule, MiniIconCardComponent],
  templateUrl: './project.component.html',
  styleUrl: './project.component.scss',
})
export class ProjectComponent implements OnInit, OnDestroy {
  @Input() project!: Project;
  @Input() isActive: boolean = false;
  @Input() index: number = 0;

  // SVG paths para os ícones
  readonly githubIconPath =
    'M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22';
  readonly linkedinIconPath =
    'M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z M4 6a2 2 0 100-4 2 2 0 000 4z';
  readonly externalLinkIconPath =
    'M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3';

  activeImageIndex = 0;
  private imageInterval!: any;

  isMobile = false;
  expandedDescription = false;

  ngOnInit(): void {
    this.checkMobile();
    window.addEventListener('resize', this.checkMobile.bind(this));

    this.startImageCarousel();
  }

  ngOnDestroy(): void {
    window.removeEventListener('resize', this.checkMobile.bind(this));
    clearInterval(this.imageInterval);
  }

  startImageCarousel(): void {
    if (!this.project.images || this.project.images.length <= 1) return;

    this.imageInterval = setInterval(() => {
      this.activeImageIndex =
        (this.activeImageIndex + 1) % this.project.images.length;
    }, 4000);
  }

  checkMobile(): void {
    this.isMobile = window.innerWidth <= 768;
  }

  toggleDescription(): void {
    this.expandedDescription = !this.expandedDescription;
  }

  goToImage(index: number): void {
    this.activeImageIndex = index;
  }

  openLink(url: string): void {
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  }
}
