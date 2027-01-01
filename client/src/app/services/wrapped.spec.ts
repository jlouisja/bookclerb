import { TestBed } from '@angular/core/testing';
import { Wrapped } from './wrapped';

describe('Wrapped', () => {
	let service: Wrapped;

	beforeEach(() => {
		TestBed.configureTestingModule({});
		service = TestBed.inject(Wrapped);
	});

	it('should be created', () => {
		expect(service).toBeTruthy();
	});
});
