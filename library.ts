class Publisher {
    title: string;
    author: string;
    pubYear: number;
    copies: number;

    constructor(title: string, author: string, pubYear: number, copies: number) {
        this.title = title;
        this.author = author;
        this.pubYear = pubYear;
        this.copies = copies;
    }
}

class Book {
    publisher: Publisher;
    pages: number;

    constructor(publisher: Publisher, pages: number) {
        this.publisher = publisher;
        this.pages = pages;
    }
}

class Magazine {
    publisher: Publisher;
    issue: number;

    constructor(publisher: Publisher, issue: number) {
        this.publisher = publisher;
        this.issue = issue;
    }
}

interface Reception {
    delivery: () => void;
    receive: () => void;
}

class Reader {
    firstName: string;
    lastName: string;
    items: Array<Book | Magazine>;

    constructor(firstName: string, lastName: string) {
        this.firstName = firstName;
        this.lastName = lastName;
        this.items = [];
    }

    receive(item: Book | Magazine): void {
        this.items.push(item);
        console.log(`${this.firstName} получил(а) ${item instanceof Book ? 'книгу' : 'журнал'}`);
    }

    delivery(item: Book | Magazine): void {
        const index = this.items.indexOf(item);
        if (index !== -1) {
            this.items.splice(index, 1);
            console.log(`${this.firstName} сдал(а) ${item instanceof Book ? 'книгу' : 'журнал'}`);
        } else {
            console.log(`${this.firstName} не имеет этого издания`);
        }
    }
}

class Library {
    collection: Array<Book | Magazine>;

    constructor() {
        this.collection = [];
    }

    addPublication(publication: Book | Magazine): void {
        this.collection.push(publication);
        console.log('Издание добавлено в библиотеку');
    }

    removePublication(publication: Book | Magazine): void {
        const index = this.collection.indexOf(publication);
        if (index !== -1) {
            this.collection.splice(index, 1);
            console.log('Издание удалено из библиотеки');
        }
    }
}

const publisher1 = new Publisher("Издательство А", "Автор А", 2020, 10);
const book1 = new Book(publisher1, 300);
const magazine1 = new Magazine(publisher1, 5);

const reader1 = new Reader("Иван", "Иванов");
const library = new Library();

library.addPublication(book1);
library.addPublication(magazine1);

reader1.receive(book1);
reader1.receive(magazine1);

reader1.delivery(book1);
library.removePublication(book1);