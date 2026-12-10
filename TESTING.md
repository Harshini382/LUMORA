# LUMORA — Testing Documentation

**Project:** LUMORA — Book Discovery Web App  
**Testing type:** Manual testing  
**Testing period:** HackGeniX Day 17–18  
**Browser:** Google Chrome  
**Operating system:** Windows  
**API:** Open Library API  
**Storage:** Browser localStorage

## Test Cases

| ID | Test scenario | Steps | Expected result | Actual result | Status |
|---|---|---|---|---|---|
| TC01 | Homepage loading | Open the website. | Homepage loads correctly. | Homepage opened successfully. | PASS |
| TC02 | Book search | Enter a book search query. | Matching books are displayed. | Search results appeared successfully. | PASS |
| TC03 | Loading indicator | Search while using Slow 3G network throttling. | Loading message appears while fetching data. | "Finding wonderful books for you..." appeared. | PASS |
| TC04 | Empty search results | Search for `xyzabc12345`. | A helpful empty-state message appears. | "0 books found" and a helpful message appeared. | PASS |
| TC05 | Network error handling | Disconnect the internet and search. | An error message is displayed. | "Unable to load books. Check your internet connection and try again." appeared. | PASS |
| TC06 | Add favourite | Click the favourite option on a book. | Book is saved to favourites. | Book was saved successfully. | PASS |
| TC07 | View favourites | Open the Favourites section. | Saved books are displayed. | Saved books appeared in a separate section. | PASS |
| TC08 | Favourite persistence | Save a book and refresh the browser. | Saved book remains in favourites. | Favourite remained saved after refresh. | PASS |
| TC09 | Theme persistence | Change the theme and refresh the browser. | Selected theme remains active. | Dark theme remained active after refresh. | PASS |
| TC10 | Book details | Open a book's details page. | Details page displays book information. | Details page opened and information was available. | PASS |
| TC11 | Mobile responsiveness | Open the website in Chrome device toolbar. | Layout fits the mobile screen. | Website layout fitted the mobile screen. | PASS |
| TC12 | Browser console | Refresh and test the main features. | No visible JavaScript errors appear. | Console appeared empty, with no visible errors. | PASS |

## Testing Summary

- Total test cases: 12
- Passed: 12
- Failed: 0
- Pending: 0

**Overall result:** All 12 documented test cases passed during manual testing.

## Notes

- Network throttling was used to verify the loading indicator.
- Internet disconnection was used to verify error handling.
- Browser refresh was used to verify favourites and theme persistence.
- Testing was performed using Google Chrome.

