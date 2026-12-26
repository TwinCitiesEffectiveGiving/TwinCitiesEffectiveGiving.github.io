import { Component, type OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DomSanitizer, type SafeResourceUrl } from '@angular/platform-browser';
import { Navbar } from './navbar/navbar';
import { Footer } from './footer/footer';
import { Carousel, type CarouselImage } from './carousel/carousel';
import { EventsService } from './events.service';
import { siteConfig } from './site-config';

@Component({
  selector: 'app-root',
  imports: [Navbar, Footer, Carousel, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App implements OnInit {
  private readonly sanitizer = inject(DomSanitizer);
  private readonly eventsService = inject(EventsService);

  protected readonly site = siteConfig;
  protected readonly calendarUrl: SafeResourceUrl =
    this.sanitizer.bypassSecurityTrustResourceUrl(siteConfig.calendarEmbedUrl);
  protected readonly mailtoLink = `mailto:${siteConfig.email}`;
  protected readonly events = this.eventsService.events;
  protected readonly eventsLoading = this.eventsService.loading;

  protected email = '';

  ngOnInit(): void {
    this.eventsService.loadEvents();
  }

  protected readonly pillars = [
    {
      title: 'Research-driven',
      description:
        'We draw on effective altruism research and charity evaluators like GiveWell to find interventions with strong evidence of impact.',
    },
    {
      title: 'Individual giving',
      description:
        'Everyone gives on their own terms, using the research and ideas we share to direct their donations where they can do the most good.',
    },
    {
      title: 'Local community',
      description:
        'Monthly meetups for conversation, guest speakers, and learning together about effective giving.',
    },
  ];

  protected readonly pastEvents = [
    'Jan. “Food, Friends, and Articles”',
    'Feed My Starving Children',
    'Presentation Night',
    'Twin Cities Effective Giving / One for the World Trivia & Happy Hour',
    'May “Food, Friends, and Articles”',
    'Documentary Night',
    'Jul. “Food, Friends, and Articles”',
    'Twin Cities Effective Giving / Compassionate Action for Animals Dine-Out',
    'Tabling - CedarFest',
    'Church USAID Cuts Presentation',
    'Tabling - VegFest',
    'UMN Presentation',
    'Book Club - Moral Ambition',
    'Giving Season Event',
  ];

  protected readonly carouselPhotos: readonly CarouselImage[] = [
    { src: 'images/about.jpg', alt: 'Members of Twin Cities Effective Giving' },
    { src: 'images/recap-1.png', alt: 'Photo from a 2026 TCEG event' },
    { src: 'images/recap-2.png', alt: 'Photo from a 2026 TCEG event' },
    { src: 'images/recap-3.png', alt: 'Photo from a 2026 TCEG event' },
    { src: 'images/recap-4.png', alt: 'Photo from a 2026 TCEG event' },
    { src: 'images/recap-5.png', alt: 'Photo from a 2026 TCEG event' },
  ];

  protected onSubscribe(): void {
    if (!this.email) {
      return;
    }
    const subject = encodeURIComponent('Email list signup');
    const body = encodeURIComponent(`Please add me to your email list.\nMy email: ${this.email}`);
    window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
  }
}
