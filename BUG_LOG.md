# LUMORA — Bug & Error Log

**Project:** LUMORA — Book Discovery Web App

| Bug ID | File | Error / Problem | How I Tackled It | Resolution |
|---|---|---|---|---|
| BUG-01 | HTML | JavaScript functionality did not work because a script file path was incorrect. | I inspected the script tags and checked whether the file paths matched the project folder structure. | Corrected the file paths so the browser could load the JavaScript files. |
| BUG-02 | CSS | Book cards were not displaying properly on smaller screen sizes. | I inspected the CSS layout and tested the page using Chrome DevTools responsive mode. | Adjusted the card width, flexbox layout and media queries to improve responsiveness. |
| BUG-03 | JavaScript (`api.js`) | Book data was not displayed when the API request failed. | I inspected the fetch function and added proper response checking and error handling using `try...catch`. | The application now displays a user-friendly error message when the API request fails. |
| BUG-04 | JavaScript (`app.js`) | Search results were not displaying a helpful message when no books matched the query. | I checked the search results array and added a condition to handle empty results. | Added an empty-state message to guide users when no books are found. |
| BUG-05 | JavaScript (`storage.js`) | Favourite books were not retained after refreshing the browser. | I reviewed the browser storage logic and used `localStorage` to save and retrieve favourite books. | Favourite books remain available after refreshing the page. |
| BUG-06 | Git | Git rejected a push because the remote repository had changes that were missing locally. | I fetched the remote changes and used `git pull --rebase origin main`. | Successfully synchronized and pushed the project to GitHub. |

## Debugging Approach

Whenever I encountered a problem, I followed these steps:

1. Identified the problem by testing the affected feature.
2. Inspected the relevant HTML, CSS or JavaScript file.
3. Used Chrome DevTools and the browser console to investigate.
4. Corrected the issue and tested the feature again.
5. Committed and pushed the changes using Git.

**Note:** Frontend entries are simulated troubleshooting examples unless independently verified in the project. The Git push issue is confirmed from development history.