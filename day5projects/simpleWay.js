function extractGenres() {
    const genres = [];
    books.forEach(book => {
        book.genres.forEach(genre => {
            if (!genres.includes(genre)) {
                genres.push(genre);
            }
        });
    });
    return genres;
}


