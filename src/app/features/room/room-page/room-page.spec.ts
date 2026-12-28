import { HarnessLoader } from '@angular/cdk/testing';
import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatButtonHarness } from '@angular/material/button/testing';
import { MATERIAL_ANIMATIONS } from '@angular/material/core';
import { MatInputHarness } from '@angular/material/input/testing';
import { MatSelectHarness } from '@angular/material/select/testing';
import { MatSnackBarHarness } from '@angular/material/snack-bar/testing';
import { provideRouter } from '@angular/router';
import { BookingService } from '../../../shared/services/booking.service';
import { RoomPage } from './room-page';

describe('RoomPage', () => {
  let fixture: ComponentFixture<RoomPage>;
  let page: HarnessLoader;
  let overlay: HarnessLoader;
  let service: BookingService;

  async function setUp(roomId: string, now = new Date(2027, 0, 4, 7, 0)): Promise<void> {
    vi.useFakeTimers({ toFake: ['Date'], now });
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        { provide: MATERIAL_ANIMATIONS, useValue: { animationsDisabled: true } },
      ],
    });
    service = TestBed.inject(BookingService);
    fixture = TestBed.createComponent(RoomPage);
    fixture.componentRef.setInput('roomId', roomId);
    page = TestbedHarnessEnvironment.loader(fixture);
    overlay = TestbedHarnessEnvironment.documentRootLoader(fixture);
    await fixture.whenStable();
  }

  async function submitBooking(start: string, end: string, name: string): Promise<void> {
    const [startSelect, endSelect] = await overlay.getAllHarnesses(MatSelectHarness);
    await startSelect.clickOptions({ text: start });
    await endSelect.clickOptions({ text: end });
    await (
      await overlay.getHarness(MatInputHarness.with({ selector: '[autocomplete=name]' }))
    ).setValue(name);
    await clickBook();
  }

  async function clickBook(): Promise<void> {
    await (await overlay.getHarness(MatButtonHarness.with({ text: 'Book' }))).click();
  }

  function bookButton(): Promise<MatButtonHarness> {
    return page.getHarness(MatButtonHarness.with({ text: 'Book room' }));
  }

  function text(): string {
    return (fixture.nativeElement as HTMLElement).textContent;
  }

  function errors(): string[] {
    return Array.from(document.querySelectorAll('mat-error'), (error) =>
      (error.textContent ?? '').trim(),
    );
  }

  afterEach(() => vi.useRealTimers());

  it('should show the schedule for today', async () => {
    await setUp('oak');

    expect(text()).toContain('Oak');
    expect(text()).toContain('08:30 – 10:30');
    expect(text()).toContain('Booked by Sofia Rossi');
    expect(text()).toContain('10:30 – 18:00');
  });

  it('should tell the user when the room does not exist', async () => {
    await setUp('unknown');

    expect(text()).toContain('Room not found');
  });

  it('should not offer a booking when the day has no free time left', async () => {
    await setUp('oak', new Date(2027, 0, 4, 17, 45));

    expect(await (await bookButton()).isDisabled()).toBe(true);
    expect(text()).toContain('There is no free time left on this day.');
  });

  it('should make a booking, confirm it and update the schedule', async () => {
    await setUp('oak');
    await (await bookButton()).click();
    await submitBooking('10:30', '11:30', 'Emma Clarke');

    const snackBar = await overlay.getHarness(MatSnackBarHarness);
    expect(await snackBar.getMessage()).toMatch(
      /^Oak is booked for Monday,? 4 January 2027, 10:30 – 11:30\.$/,
    );
    expect(text()).toContain('Booked by Emma Clarke');
  });

  it('should explain why an overlapping booking is rejected', async () => {
    await setUp('oak');
    const count = service.bookings().length;
    await (await bookButton()).click();
    await submitBooking('10:00', '11:00', 'Emma Clarke');

    expect(errors()).toEqual(['Overlaps the booking by Sofia Rossi, 08:30 – 10:30.']);
    expect(service.bookings().length).toBe(count);
  });

  it('should show which fields are missing', async () => {
    await setUp('oak');
    await (await bookButton()).click();
    await clickBook();

    expect(errors()).toEqual(['Choose a start time.', 'Choose an end time.', 'Enter your name.']);
  });

  it('should explain when the start time passes while the form is open', async () => {
    await setUp('elm', new Date(2027, 0, 4, 8, 59));
    const count = service.bookings().length;
    await (await bookButton()).click();
    vi.setSystemTime(new Date(2027, 0, 4, 9, 1));
    await submitBooking('09:00', '10:00', 'Emma Clarke');

    expect(errors()).toEqual(['The start time is in the past.']);
    expect(service.bookings().length).toBe(count);
  });
});
