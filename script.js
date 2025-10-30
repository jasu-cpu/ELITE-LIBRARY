// --- 1. Book Database (CSE Focus) ---
const libraryBooks = [
    { id: 1, title: "Introduction to Algorithms", author: "Cormen et al.", year: 2009, dept: "CSE", status: "Available" },
    { id: 2, title: "The C Programming Language", author: "Kernighan & Ritchie", year: 1988, dept: "CSE", status: "Available" },
    { id: 3, title: "Database System Concepts", author: "Silberschatz et al.", year: 2020, dept: "CSE", status: "Available" },
    { id: 4, title: "Operating System Concepts", author: "Silberschatz et al.", year: 2018, dept: "CSE", status: "Available" },
    { id: 5, title: "Computer Networks: A Top-Down Approach", author: "Kurose & Ross", year: 2017, dept: "CSE", status: "Available" },
    { id: 6, title: "Design Patterns: Elements of Reusable Object-Oriented Software", author: "Gamma et al.", year: 1994, dept: "CSE", status: "Unavailable" },
    { id: 7, title: "Structure and Interpretation of Computer Programs (SICP)", author: "Abelson & Sussman", year: 1996, dept: "CSE", status: "Available" },
    { id: 8, title: "Artificial Intelligence: A Modern Approach", author: "Russell & Norvig", year: 2020, dept: "CSE", status: "Available" },
];

const bookListElement = document.getElementById('bookList');
const searchInput = document.getElementById('searchInput');
const suggestionsBox = document.getElementById('suggestionsBox');
const navLinks = document.querySelectorAll('.nav-link');
const pageSections = document.querySelectorAll('.page-section');

// NEW ELEMENTS FOR ADD BOOK
const addBookForm = document.getElementById('addBookForm');
const addBookMessage = document.getElementById('addBookMessage');

// --- 2. Rendering Function ---
function renderBookList(books) {
    bookListElement.innerHTML = ''; // Clear previous list

    if (books.length === 0) {
        bookListElement.innerHTML = '<p style="grid-column: 1 / -1; text-align: center; padding: 20px;">No books found matching your search.</p>';
        return;
    }

    books.forEach(book => {
        const statusClass = book.status === 'Available' ? 'status-available' : 'status-unavailable';

        const bookCard = `
            <div class="book-card">
                <h3>${book.title}</h3>
                <p><strong>Author:</strong> ${book.author}</p>
                <p><strong>Year:</strong> ${book.year}</p>
                <span class="status-tag ${statusClass}">${book.status}</span>
            </div>
        `;
        bookListElement.innerHTML += bookCard;
    });
}

// --- 3. Search and Suggestions Logic (Key Feature) ---
function handleSearch(event) {
    const searchTerm = event.target.value.toLowerCase().trim();
    
    // Clear suggestions if search term is empty
    if (searchTerm === '') {
        suggestionsBox.innerHTML = '';
        suggestionsBox.style.display = 'none';
        renderBookList(libraryBooks); // Render all books when search is cleared
        return;
    }

    // Filter books based on search term
    const filteredBooks = libraryBooks.filter(book => 
        book.title.toLowerCase().includes(searchTerm) || 
        book.author.toLowerCase().includes(searchTerm)
    );
    
    // Render the filtered list
    renderBookList(filteredBooks);

    // Generate suggestions based on matching prefixes (for the alphabet display effect)
    const suggestions = libraryBooks
        .filter(book => book.title.toLowerCase().startsWith(searchTerm))
        .map(book => book.title)
        .slice(0, 5); // Limit to 5 suggestions

    displaySuggestions(suggestions);
}

function displaySuggestions(suggestions) {
    suggestionsBox.innerHTML = '';
    
    if (suggestions.length > 0) {
        suggestionsBox.style.display = 'block';
        suggestions.forEach(title => {
            const li = document.createElement('li');
            li.textContent = title;
            li.onclick = () => {
                searchInput.value = title; // Set input to selected suggestion
                suggestionsBox.style.display = 'none'; // Hide box
                // Manually trigger search for the full title
                renderBookList(libraryBooks.filter(book => book.title === title)); 
            };
            suggestionsBox.appendChild(li);
        });
    } else {
        suggestionsBox.style.display = 'none';
    }
}

// Close suggestions when clicking outside
document.addEventListener('click', (e) => {
    if (!suggestionsBox.contains(e.target) && e.target !== searchInput) {
        suggestionsBox.style.display = 'none';
    }
});


// --- NEW 4. Add Book Logic (NEW FEATURE) ---
function addNewBook(event) {
    event.preventDefault(); // Stop the form from submitting normally

    const title = document.getElementById('bookTitle').value.trim();
    const author = document.getElementById('bookAuthor').value.trim();
    const year = parseInt(document.getElementById('bookYear').value.trim(), 10);
    const dept = "CSE"; // Default department for this system
    const status = "Available"; // New books are available

    // Simple validation
    if (!title || !author || isNaN(year) || year.toString().length !== 4) {
        addBookMessage.textContent = "Please fill out all fields correctly (Year must be 4 digits).";
        addBookMessage.style.backgroundColor = '#f8d7da'; // Error color
        addBookMessage.style.color = '#721c24';
        addBookMessage.style.border = '1px solid #721c24';
        addBookMessage.style.display = 'block';
        return;
    }

    // Create a simple unique ID (using current max ID + 1)
    const newId = libraryBooks.length > 0 ? Math.max(...libraryBooks.map(b => b.id)) + 1 : 1;

    const newBook = {
        id: newId,
        title: title,
        author: author,
        year: year,
        dept: dept,
        status: status
    };

    // Add the new book to the database array
    libraryBooks.push(newBook);

    // Provide user feedback
    addBookMessage.textContent = `Success! "${title}" by ${author} has been added.`;
    addBookMessage.style.backgroundColor = '#d4edda'; // Success color
    addBookMessage.style.color = '#155724';
    addBookMessage.style.border = '1px solid #155724';
    addBookMessage.style.display = 'block';

    // Clear the form
    addBookForm.reset();

    // Update the Book List and Stats
    renderBookList(libraryBooks);
    document.getElementById('stat-total-books').textContent = libraryBooks.length;
}


// --- 5. Page Redirection Simulation (Key Feature) ---
function goToSection(targetId) {
    // 1. Hide all sections
    pageSections.forEach(section => {
        section.classList.add('hidden');
    });

    // 2. Show the target section
    const targetSection = document.getElementById(targetId);
    if (targetSection) {
        targetSection.classList.remove('hidden');
    }

    // 3. Update the active class in the navbar
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-target') === targetId) {
            link.classList.add('active');
        }
    });

    // Optional: Update the URL hash for a better user experience (e.g. #books)
    const newHash = `#${targetId.replace('-section', '')}`;
    if (window.location.hash !== newHash) {
        history.pushState(null, null, newHash);
    }
}

// Event listeners for navbar links
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault(); // Prevent default link behavior
        const targetId = link.getAttribute('data-target');
        goToSection(targetId);
        // Hide message when navigating away from add book section
        addBookMessage.style.display = 'none';
    });
});

// Initial load: Check hash for deep linking, otherwise default to home
function initialPageLoad() {
    const hash = window.location.hash.substring(1); // e.g. 'books' from '#books'
    const defaultSection = 'home-section';
    const targetId = hash ? `${hash}-section` : defaultSection;
    
    // Ensure the hash points to a valid section
    if (document.getElementById(targetId)) {
        goToSection(targetId);
    } else {
        goToSection(defaultSection);
    }

    // Render the initial full book list
    renderBookList(libraryBooks);

    // Update stats on the About page
    document.getElementById('stat-total-books').textContent = libraryBooks.length;
}


// --- 6. Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    // Event listener for live search input
    searchInput.addEventListener('input', handleSearch);
    
    // NEW Event listener for Add Book Form submission
    addBookForm.addEventListener('submit', addNewBook);
    
    // Initialization function
    initialPageLoad();
});