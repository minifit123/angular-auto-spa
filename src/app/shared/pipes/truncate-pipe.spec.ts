import { TruncatePipe } from './truncate-pipe';

describe('TruncatePipe', () => {
  const pipe = new TruncatePipe();

  it('create an instance', () => {
    expect(pipe).toBeTruthy();
  });

  it('returns empty string for null, undefined or empty string', () => {
    expect(pipe.transform(null)).toBe('');
    expect(pipe.transform(undefined)).toBe('');
    expect(pipe.transform('')).toBe('');
  });

  it('returns short string unchanged', () => {
    const text = 'BMW X5 2024';
    expect(pipe.transform(text, 20)).toBe(text);
  });

  it('truncates long string and appends ellipsis', () => {
    const text = 'Very long car description that should be truncated cleanly';
    expect(pipe.transform(text, 20)).toBe('Very long car descri...');
  });
});
