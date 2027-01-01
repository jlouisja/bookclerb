export interface Book {
	_id: string;
	title: string;
	author: string;
	authorGender?: string;
	authorNationality?: string;
	authorRace?: string;
	authorPreference?: boolean;
	coverImageUrl?: string;
	description?: string;
	pages?: number;
	genre?: string;
	monthRead: number;
	yearRead: number;
	yearPublished?: number;
	goodreadsRating?: number;
	clubRating?: number;
	clubNotes?: string;
	memberId?: { _id: string; name: string };
}
