import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { DoseMemo } from './dosememo';

describe('DoseMemo', () => {
  let component: DoseMemo;
  let fixture: ComponentFixture<DoseMemo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DoseMemo],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(DoseMemo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

describe('roundedDownloads', () => {
  it('hides small counts and rounds down the rest', async () => {
    const { roundedDownloads } = await import('./dosememo');
    expect(roundedDownloads(0)).toBeNull();
    expect(roundedDownloads(9)).toBeNull();
    expect(roundedDownloads(27)).toBe('20');
    expect(roundedDownloads(149)).toBe('100');
    expect(roundedDownloads(1234)).toBe('1200');
  });
});
