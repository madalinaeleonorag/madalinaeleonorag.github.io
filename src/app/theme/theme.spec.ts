import { activeYearColor } from './theme';

describe('activeYearColor', () => {
  it('is the Pantone colour of the current year', () => {
    expect(activeYearColor(new Date(2026, 11, 14)).name).toBe('Cloud Dancer');
    expect(activeYearColor(new Date(2027, 0, 1)).name).toBe('Aqua Splash');
  });

  it('keeps the newest colour while next year’s is not added yet', () => {
    expect(activeYearColor(new Date(2030, 5, 1)).name).toBe('Aqua Splash');
  });
});
