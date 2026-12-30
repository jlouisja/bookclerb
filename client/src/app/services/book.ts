import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, Service, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Book } from '../models/book';

@Service()
export class BookService {
	private readonly http = inject(HttpClient);
	private readonly baseUrl = '/api/books';

	getBooksByYear(year: number): Observable<Book[]> {
		return this.http.get<Book[]>(this.baseUrl, {
			params: new HttpParams().set('year', year),
		});
	}

	getYears(): Observable<number[]> {
		return this.http.get<number[]>(`${this.baseUrl}/years`);
	}

	getBook(id: string): Observable<Book> {
		return this.http.get<Book>(`${this.baseUrl}/${id}`);
	}

	getMostReadGenre(year: number): Observable<{ genre: string; count: number }> {
		return this.http.get<{ genre: string; count: number }>(
			`${this.baseUrl}/${year}/most-read-genre`
		);
	}
}
