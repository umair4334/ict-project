# ICT Lab 11: Website with JavaScript Validation and PHP/MySQL Form Handler

## Team Members
- **Umair Ahmad** — Enrollment: `01-134262-145` — GitHub: `@umair4334`
- **[Partner Name]** — Enrollment: `[Partner Enrollment]` — GitHub: `@[partner-username]`

## Project Overview
This project implements all Lab 11 activities for *Introduction to Information and Communication Technology Lab* (Bahria University, Islamabad):

| File | Purpose |
| --- | --- |
| `index.html`, `first.css`, `first.js` | Part 1 basics (console, variables, objects, operators, conditions, functions) and Activity 1 DOM Tasks 1–8 + Bonus image switcher (`img1.jpg` / `img2.jpg`) |
| `second.html`, `second.css`, `second.js` | Section 11.1.8 DOM practice page (element selectors, `tagName`/`innerText`/`innerHTML`, `for...of` loop with template literals) |
| `calculator.html`, `calculator.js` | Activity 2 interactive calculator widget (`+`, `-`, `*`, `/`, `%`, `**`, Clear button, red error messages) |
| `contact.html`, `validate.js` | Part 2 & Activity 3 contact registration form with HTML5 + JavaScript validation (ID, Name, Email, Phone starting with `03` and 11 digits) and live error clearing on `input` |
| `connect.php` | Part 3 MySQL connection test script |
| `insert.php` | Part 3 & Activity 4 (Extension 2) server-side validation and prepared-statement `INSERT` handler |
| `display.php` | Activity 4 (Extension 1) displays all saved rows from `users` safely using `htmlspecialchars()` |
| `database.sql` | Reference SQL script to create `user_system` and `users` |

## Database Details
- **Database Name:** `user_system`
- **MySQL Port:** `3308` (configured for lab PCs; change `3308` to `3306` in `connect.php`, `insert.php`, and `display.php` if your local XAMPP uses the default port)
- **Table Name:** `users`

| Column Name | Type | Length | Index |
| --- | --- | --- | --- |
| `id` | `INT` | `11` | `PRIMARY` |
| `name` | `VARCHAR` | `100` | — |
| `email` | `VARCHAR` | `100` | — |

## How to Run on XAMPP
1. Copy the `ict_project` folder into `C:\xampp\htdocs\ict_project\`.
2. Open **XAMPP Control Panel** and click **Start** next to **Apache** and **MySQL**.
3. Check the **Port(s)** column next to MySQL (default lab port is `3308`; if yours shows `3306`, update the port in `connect.php`, `insert.php`, and `display.php`).
4. Open `http://localhost/phpmyadmin`:
   - Create a database named `user_system` and a table `users` with columns `id`, `name`, `email` (or import `database.sql`).
5. Test the pages in your browser (using `http://localhost/`, **not** `file:///`):
   - DOM tasks: `http://localhost/ict_project/index.html`
   - DOM practice: `http://localhost/ict_project/second.html`
   - Calculator: `http://localhost/ict_project/calculator.html`
   - DB connection test: `http://localhost/ict_project/connect.php`
   - Contact form: `http://localhost/ict_project/contact.html`
   - Saved records: `http://localhost/ict_project/display.php`
6. Submit 3 sample records via `contact.html`, open `users` → **Browse** in phpMyAdmin, and save a screenshot (e.g., `phpmyadmin_browse.png`) in this repository.

## GitHub Collaboration Checklist (Activity 5)
- Push `contact.html` and `validate.js` on branch `feature/contact-validation` referencing Issue `#1` (`Closes #1`) and have your partner review and approve the PR.
- Swap roles and push `connect.php`, `insert.php`, and `display.php` on branch `feature/php-mysql` referencing Issue `#2` (`Closes #2`), then review and merge into `main`.
