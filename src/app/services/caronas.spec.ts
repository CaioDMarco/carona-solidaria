import { TestBed } from '@angular/core/testing';
import { Caronas } from './caronas';

describe('Caronas', () => {
  let service: Caronas;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Caronas);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
