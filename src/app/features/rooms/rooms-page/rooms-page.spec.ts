import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RoomsPage } from './rooms-page';

describe('RoomsPage', () => {
  it('should link to each of the 10 rooms', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(RoomsPage);
    await fixture.whenStable();

    const element: HTMLElement = fixture.nativeElement;
    const links = Array.from(element.querySelectorAll('a'), (link) => link.getAttribute('href'));
    expect(new Set(links).size).toBe(10);
    expect(links).toContain('/rooms/oak');
  });
});
