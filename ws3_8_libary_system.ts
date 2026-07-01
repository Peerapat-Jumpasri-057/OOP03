enum BookGenre {
    Action,
    Comedy,
    Drama,
    SciFi
}

interface Book {
    title: string;
    author: string;
    genre: BookGenre;
}

type LibraryInventory = Book[];

const library: LibraryInventory = [
    {
        title: "Dune",
        author: "Frank Herbert",
        genre: BookGenre.SciFi
    },
    {
        title: "The Hobbit",
        author: "J.R.R. Tolkien",
        genre: BookGenre.Action
    },
    {
        title: "The Fault in Our Stars",
        author: "John Green",
        genre: BookGenre.Drama
    },
    {
        title: "Foundation",
        author: "Isaac Asimov",
        genre: BookGenre.SciFi
    }
];

function printSciFiBooks(inventory: LibraryInventory): void {
    console.log("Sci-Fi Books:");

    for (const book of inventory) {
        if (book.genre === BookGenre.SciFi) {
            console.log(`- ${book.title} by ${book.author}`);
        }
    }
}

printSciFiBooks(library);