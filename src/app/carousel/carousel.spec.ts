import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Carousel, type CarouselImage } from './carousel';

const images: CarouselImage[] = [
  { src: 'images/about.jpg', alt: 'About photo' },
  { src: 'images/recap-1.png', alt: 'Event photo' },
  { src: 'images/recap-2.png', alt: 'Another event photo' },
];

describe('Carousel', () => {
  let fixture: ComponentFixture<Carousel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Carousel],
    }).compileComponents();

    fixture = TestBed.createComponent(Carousel);
    fixture.componentRef.setInput('images', images);
    await fixture.whenStable();
  });

  it('should show the first image initially', () => {
    const slides = fixture.nativeElement.querySelectorAll('.carousel__slide--active');
    expect(slides.length).toBe(1);
    expect(slides[0].getAttribute('src')).toBe('images/about.jpg');
  });

  it('should advance and go back with the arrow buttons', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    compiled.querySelector<HTMLButtonElement>('.carousel__arrow--next')!.click();
    fixture.detectChanges();
    expect(compiled.querySelector('.carousel__slide--active')?.getAttribute('src')).toBe(
      'images/recap-1.png',
    );

    compiled.querySelector<HTMLButtonElement>('.carousel__arrow--prev')!.click();
    fixture.detectChanges();
    expect(compiled.querySelector('.carousel__slide--active')?.getAttribute('src')).toBe(
      'images/about.jpg',
    );
  });
});
