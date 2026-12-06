# LUMORA — Every Book Hides a Little Magic

LUMORA is a responsive book discovery web application that helps readers
discover books, explore different genres, search for stories and save
their favourite books in one place.

## About the Project

Finding a book that matches your interests can sometimes be difficult.
LUMORA provides a simple and elegant platform where readers can search
for books, explore categories and maintain their own collection of
favourite books.

## Features

- Search books by title or author.
- Discover books using the Open Library API.
- Explore books by genre.
- View individual book details.
- Save and remove favourite books.
- Store favourites using browser localStorage.
- Switch between light and dark themes.
- Responsive layout for desktop, tablet and mobile devices.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Open Library Search API
- Browser localStorage
- Git and GitHub
- Visual Studio Code

## Design Themes

### Vintage Library — Light Theme

- Warm Ivory: #F7F0E3
- Dark Brown: #30251F
- Leather Brown: #704B35
- Antique Gold: #B58A5A
- Parchment: #DCC9A5

### Deep Night — Dark Theme

- Midnight Plum: #160D12
- Burgundy Wine: #47040A
- Deep Burgundy: #681923
- Antique Gold: #C49A63
- Warm Ivory: #F3E8DC

## Typography

- Headings: Cormorant Garamond
- Body text: Lato

## Project Structure

```text
LUMORA/
├── index.html
├── pages/
│   ├── explore.html
│   ├── book-details.html
│   └── favourites.html
├── css/
│   ├── style.css
│   └── responsive.css
├── js/
│   ├── app.js
│   ├── api.js
│   └── storage.js
├── images/
├── docs/
│   └── requirements.md
├── README.md
└── .gitignore
```

## API Used

LUMORA uses the Open Library API to retrieve book information.

API documentation:
https://openlibrary.org/developers/api

Search API:
https://openlibrary.org/search.json

Cover API:
https://covers.openlibrary.org/

## How to Run the Project

1. Clone or download the LUMORA repository.
2. Open the project folder in Visual Studio Code.
3. Install the Live Server extension if it is not already installed.
4. Right-click index.html.
5. Select Open with Live Server.
6. Explore books using the search bar and genre filters.

An internet connection is required to retrieve book information and
cover images from Open Library.

## Data Storage

Favourite books and theme preferences are stored in the browser's
localStorage.

The application does not require a backend server or database.

## Future Improvements

- Recently viewed books.
- More advanced genre filters.
- Improved book recommendations.
- Pagination and additional search controls.
- More detailed book information.
- Enhanced accessibility and user experience.

## Developer

Developed as a project for HackGeniX.

## Acknowledgements

- Open Library for providing the book discovery API.
- Google Fonts for typography resources.

---

LUMORA — Every book hides a little magic.
