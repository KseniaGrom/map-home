import ErrorRepository from '../ErrorRepository.js';

describe('ErrorRepository', () => {
  let repo;

  beforeEach(() => {
    repo = new ErrorRepository();
  });

  test('возвращает описание ошибки для существующего кода', () => {
    expect(repo.translate(404)).toBe('Not Found');
    expect(repo.translate(500)).toBe('Internal Server Error');
    expect(repo.translate(403)).toBe('Forbidden');
  });

  test('возвращает Unknown error для неизвестного кода', () => {
    expect(repo.translate(999)).toBe('Unknown error');
    expect(repo.translate(0)).toBe('Unknown error');
    expect(repo.translate(418)).toBe('Unknown error');
  });

  test('работает с отрицательными кодами', () => {
    expect(repo.translate(-1)).toBe('Unknown error');
    expect(repo.translate(-404)).toBe('Unknown error');
  });

  test('работает с граничными значениями', () => {
    expect(repo.translate()).toBe('Unknown error');
    expect(repo.translate(null)).toBe('Unknown error');
    expect(repo.translate(undefined)).toBe('Unknown error');
  });
});