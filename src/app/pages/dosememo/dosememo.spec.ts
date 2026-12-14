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
