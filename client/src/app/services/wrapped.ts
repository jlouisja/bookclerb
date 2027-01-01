import { Service, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { YearWrap } from '../models/year-wrap';
import { Observable } from 'rxjs';

@Service()
export class WrappedService {
	private readonly http = inject(HttpClient);
	private readonly baseUrl = '/api/wrapped';

	getWrapped(year: number): Observable<YearWrap> {
		return this.http.get<YearWrap>(`${this.baseUrl}/${year}`);
	}
}
