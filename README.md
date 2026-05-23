# Python Programming Study Hub

An interactive, visual educational website for teaching Python programming — designed for classroom use and self-study.

**Made By Alfred Ramzy (Alfredo)**

## Description

This project is a lecture hub with three fully interactive HTML lessons covering Object-Oriented Programming (OOP), advanced OOP concepts, and practical Python GUI + data preprocessing. Content is presented in Arabic-first layout with RTL support, dark/light mode, responsive design, and interactive demos.

## Lectures Included

| # | File | Topics |
|---|------|--------|
| 1 | `lecture-1-oop.html` | Classes, Objects, Constructor, `self`, Methods, Class Variables, Instance Variables |
| 2 | `lecture-2-oop-advanced.html` | Polymorphism, Encapsulation, Inheritance, Override, Access Modifiers, Getters/Setters, `super()` |
| 3 | `lecture-3-tkinter-pandas.html` | Tkinter widgets, button events, BMI, calculator, CSV, missing values, duplicates |

## Technologies Used

- **HTML5** — semantic structure, accessibility
- **CSS3** — Grid, Flexbox, custom properties, responsive design, dark/light themes
- **JavaScript** — theme toggle, navigation, interactive demos, quizzes

## How to Run

No build step or backend required.

1. Clone or download this repository
2. Open `index.html` in any modern web browser (Chrome, Firefox, Edge, Safari)

That's it — the site runs entirely locally with relative paths.

## GitHub Pages Deployment

1. Push this repository to GitHub
2. Go to **Settings → Pages**
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**
4. Select the `main` branch and `/ (root)` folder
5. Save — your site will be live at `https://<username>.github.io/<repo-name>/`

Ensure `index.html` stays in the repository root (already configured).

## Project Structure

```
├── index.html                    # Main landing page / lecture hub
├── lecture-1-oop.html            # Lecture 1 — OOP Basics
├── lecture-2-oop-advanced.html   # Lecture 2 — PEI
├── lecture-3-tkinter-pandas.html # Lecture 3 — Tkinter + Pandas
├── global.css                      # Shared styles, theme, credits, course nav
├── home.css                        # Landing page styles
├── lecture.css                     # Lecture 3 styles
├── main.js                         # Shared JavaScript (theme, nav)
├── lecture-3.js                    # Lecture 3 interactive demos & quiz
├── README.md
└── .gitignore
```

## Author

**Made By Alfred Ramzy (Alfredo)**

Educational content created for teaching Python programming in an engaging, visual way.

## License

For educational use. All lecture content is intended for classroom and student learning.
