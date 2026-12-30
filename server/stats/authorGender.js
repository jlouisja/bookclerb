import countBy from './countBy.js';

const normalize = (gender) => {
	const g = gender?.trim().toLowerCase();
	if (g === 'female' || g === 'f' || g === 'woman') return 'Female';
	if (g === 'male' || g === 'm' || g === 'man') return 'Male';
	return gender?.trim() ? 'Other' : 'Unknown';
};

export default function authorGender({ books }) {
	// count distinct authors, not books, so a repeat author isn't counted twice
	const seen = new Map();
	for (const b of books) {
		const name = b.book_author?.trim() || String(b._id);
		if (!seen.has(name)) seen.set(name, normalize(b.authorGender));
	}

	const counts = countBy([...seen.values()], (g) => g);
	const total = seen.size;
	const get = (k) => counts.get(k) ?? 0;

	return {
		id: 'authorGender',
		title: 'Female vs male authors',
		data: {
			female: get('Female'),
			male: get('Male'),
			other: get('Other'),
			unknown: get('Unknown'),
			total,
			femalePercent: total ? Math.round((get('Female') / total) * 100) : 0,
			malePercent: total ? Math.round((get('Male') / total) * 100) : 0,
		},
	};
}
