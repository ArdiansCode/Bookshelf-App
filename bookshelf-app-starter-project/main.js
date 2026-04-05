// Do your work here...
// akses dom elemen
const bookForm = document.getElementById('bookForm');
const bookForSubmit = document.getElementById('bookForSubmit');
const searchBook = document.getElementById('searchBook');
const searchSubmit = document.getElementById('searchSubmit');
const incompleteBookList = document.getElementById('incompleteBookList');
const completeBookList = document.getElementById('completeBookList');

// key untuk strorage
const BOOKSHELF_APP_STORAGE_KEY = 'BOOKSHELF_APP';

// event saat submit form
bookForm.addEventListener('submit', function (event) {
    event.preventDefault();

    const bookForTitle = document.getElementById('bookFormTitle').value;
    const bookForAuthor = document.getElementById('bookFormAuthor').value;
    const bookForYear = document.getElementById('bookFormYear').value;
    const bookForIsComplete = document.getElementById('bookFormIsComplete').checked;

    const book = {
        id: +new Date(),
        title: bookForTitle,
        author: bookForAuthor,
        year: Number(bookForYear),
        isComplete: bookForIsComplete
    }

    const books = JSON.parse(localStorage.getItem(BOOKSHELF_APP_STORAGE_KEY)) || [];

    books.push(book);

    localStorage.setItem(BOOKSHELF_APP_STORAGE_KEY, JSON.stringify(books));
    console.log('submit form berhasil');
    renderBooks();
    this.reset();
});

// ambil data
function getBooks() {
    return JSON.parse(localStorage.getItem(BOOKSHELF_APP_STORAGE_KEY)) || [];
}

// buat elemen buku
function createBookElement(book) {
    const bookItem = document.createElement('div');
    bookItem.setAttribute('data-bookid', book.id);
    bookItem.setAttribute('data-testid', 'bookItem');

    bookItem.innerHTML = `
        <div class="book">
        <h3 data-testid="bookItemTitle">${book.title}</h3>
        <p data-testid="bookItemAuthor">Penulis: ${book.author}</p>
        <p data-testid="bookItemYear">Tahun: ${book.year}</p>
        <div>
        <button data-testid="bookItemIsCompleteButton" class="finished">
            ${book.isComplete ? 'Belum selesai dibaca' : 'Selesai dibaca'}
        </button>
        <button data-testid="bookItemDeleteButton" class="delete">Hapus Buku</button>
        <button data-testid="bookItemEditButton" class="edit">Edit Buku</button>
        </div>
        </div>
    `;

    // tombol aksi
    const deleteButton = bookItem.querySelector('[data-testid="bookItemDeleteButton"]');
    const editButton = bookItem.querySelector('[data-testid="bookItemEditButton"]');
    const completeButton = bookItem.querySelector('[data-testid="bookItemIsCompleteButton"]');

    // event tombol hapus
    deleteButton.addEventListener('click', () => {
        deleteBook(book.id);
    });

    // event tombol edit
    editButton.addEventListener('click', () => {
        editBook(book);
    });

    // event tombol selesai/belum selesai
    completeButton.addEventListener('click', () => {
        toggleBookStatus(book.id);
    });
    
    return bookItem;   
}

// render buku
function renderBooks() {
    const incompleteBookList = document.getElementById('incompleteBookList');
    const completeBookList = document.getElementById('completeBookList');

    incompleteBookList.innerHTML = '';
    completeBookList.innerHTML = '';

    const books = getBooks();

    for (const book of books) {
        const bookElement = createBookElement(book);

        if (book.isComplete) {
        completeBookList.append(bookElement);
        } else {
        incompleteBookList.append(bookElement);
        }
    }
}

document.addEventListener('DOMContentLoaded', renderBooks);
renderBooks();

// fungsi hapus buku
function deleteBook(bookId) {
    let books = getBooks();
    books = books.filter(book => book.id !== bookId);

    localStorage.setItem(BOOKSHELF_APP_STORAGE_KEY, JSON.stringify(books));
    renderBooks();
}

// fungsi edit buku
function editBook(book) {
    document.getElementById('bookFormTitle').value = book.title;
    document.getElementById('bookFormAuthor').value = book.author;
    document.getElementById('bookFormYear').value = book.year;
    document.getElementById('bookFormIsComplete').checked = book.isComplete;

    deleteBook(book.id);
}

// fungsi toggle status buku
function toggleBookStatus(bookId) {
    const books = getBooks();
    const book = books.find(b => b.id === bookId);

    book.isComplete = !book.isComplete;

    localStorage.setItem(BOOKSHELF_APP_STORAGE_KEY, JSON.stringify(books));
    renderBooks();
}

// event saat submit pencarian
searchSubmit.addEventListener('click', function (event) {
    event.preventDefault();
    const keyword = document.getElementById('searchBookTitle').value.toLowerCase();
    searchBooks(keyword);
});

// fungsi pencarian buku
function searchBooks(keyword) {
    const incompleteBookList = document.getElementById('incompleteBookList');
    const completeBookList = document.getElementById('completeBookList');

    incompleteBookList.innerHTML = '';
    completeBookList.innerHTML = '';

    const books = getBooks();

    const filteredBooks = books.filter(book =>
        book.title.toLowerCase().includes(keyword)
    );

    for (const book of filteredBooks) {
        const bookElement = createBookElement(book);

        if (book.isComplete) {
            completeBookList.append(bookElement);
        } else {
            incompleteBookList.append(bookElement);
        }
    }
}
