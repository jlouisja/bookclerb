// Count books by a key function; blank/missing keys are skipped.
export default function countBy(books, keyFn) {
	const counts = new Map();
	for (const book of books) {
		const key = keyFn(book)?.toString().trim();
		if (!key) continue;
		counts.set(key, (counts.get(key) ?? 0) + 1);
	}
	return counts;
}

// Sorted [{ name, count }], highest first, ties alphabetical.
export const toRanked = (counts) =>
	[...counts.entries()]
		.map(([name, count]) => ({ name, count }))
		.sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
