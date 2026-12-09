# Raul Suleymanli — Academic Portfolio

A personal academic portfolio for **SITE 1101 — Principles of Information Systems**. It presents Raul Suleymanli, a Mathematics student at ADA University, and documents the academic milestones and university projects provided for this assignment.

## Website pages

- **Home (`index.html`)** — the original portfolio home layout, profile portrait, introduction, ADA University, Mathematics, academic year 2026, and links to the other pages.
- **About (`about.html`)** — a five-shot, interactive football penalty challenge. Each successful goal reveals the next achievement; saves and missed shots do not unlock one.
- **Projects (`projects.html`)** — exactly three university project cards, with clearly labeled CSS visual placeholders and links to the provided YouTube videos.

## Features

- Futuristic black, electric-blue, and purple visual identity; dark mode is the default.
- Persistent dark/light mode using `localStorage`, shared navigation with active-page indicator, and an accessible responsive mobile menu.
- Animated background details, a page loading transition, scroll reveals, progress indicator, subtle desktop cursor aura, and lightweight 3D-inspired card tilt.
- Football penalty game with five attempts, three aim directions, a diving goalkeeper, animated shot result, live score, remaining attempts, end-of-game score, and restart.
- The game reveals at most five academic achievements in chronological order, one for each scored goal. Achievements are not saved after restarting or leaving the page.
- Responsive layouts, keyboard focus styling, reduced-motion support, and no external libraries or runtime dependencies.
- CSS-generated project visual placeholders, explicitly labeled as placeholders until original photos are added.

## Academic achievements

These are revealed only as the player scores:

1. **Starting My Academic Journey** — "I started my study career at School № 301."
2. **Kangaroo Math Olympiad — 1st Place** — "As an ambitious student to mathematics, I often participated in olympiads and competitions. My first step was getting 1st place in Kangaroo Math Olympiad."
3. **Lutfi Zade-Math Olympiad** — "Next, I took part in Lutfi Zade-Math Olympiad and got a place in front-runners."
4. **Chemistry Olympiad — 3rd Place** — "I also participated in chemistry olympiads and got the 3rd place."
5. **ADA University** — "After graduating from high school, I decided to continue my study career at ADA University."

## University projects

1. **Logic Gates — Group 42**

   In this project, as the members of Group 42, we learned and constructed logic gates. We managed to make AND, OR, NOT, and even XOR gates and explain the working principles of each one of it.
   - [YouTube video](https://www.youtube.com/watch?v=OzrMFe_KKk0)
   - [YouTube Shorts video](https://www.youtube.com/shorts/ORHvQyppaAU)

2. **Coding Outreach — School No. 171**

   Here we organized a class meeting in School No. 171. We gathered with 6th class students and taught them about coding. Furthermore, we provided them with information about ADA University, asked and answered their questions, gave certificates, and buy some gifts for them. It was a memorable journey.
   - [YouTube video](https://www.youtube.com/watch?v=OyD7VwixjJk)

3. **LEGO Mindstorms EV3 — Line-Following Robot**

   This project was about working with robots. Here we worked with LEGO Mindstorms EV3 robot and made line-following codes for it. We managed to write the correct code in MakeCode and make the robot move. As it was our last group project, I would like to thank my team mates for their hard work, collaboration, and support.
   - [YouTube video](https://www.youtube.com/watch?v=NW0Yp9Ac7tY)

## Technologies

- HTML5
- CSS3
- Vanilla JavaScript

## Project structure

```text
testacc-gif.github.io/
├── index.html
├── about.html
├── projects.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── assets/
    └── images/
        └── profile.webp
```

The supplied portrait is in `assets/images/profile.webp`; the original `gitavatar.webp` at the repository root is preserved. Project photos have not been provided, so the project cards use CSS-drawn placeholders rather than invented images or broken image references.

## Run locally

Open `index.html` in a browser, or start a static server from the repository root. For example, with Python installed:

```sh
python -m http.server 8000
```

Then visit `http://localhost:8000`. No package installation or build step is needed.

## Replace images

- **Profile portrait:** replace `assets/images/profile.webp` with the new image, keeping that filename, or update the image source in `index.html`.
- **Project photos:** when available, add original images to `assets/images/` with descriptive names such as `logic-gates.jpg`, `coding-outreach.jpg`, and `lego-robotics.jpg`. Replace the corresponding labeled `.project-visual` placeholder in `projects.html` with an `<img>` element and accurate alt text. Do not label placeholders as photographs.

## GitHub repository and Pages

- Repository: [testacc-gif/testacc-gif.github.io](https://github.com/testacc-gif/testacc-gif.github.io)
- GitHub profile: [github.com/testacc-gif](https://github.com/testacc-gif)
- Intended website: <https://testacc-gif.github.io/>

To publish using GitHub Pages:

1. Push the repository to GitHub when ready. This project setup does not push code.
2. Open **Settings → Pages** in the repository.
3. Under **Build and deployment**, select **Deploy from a branch**.
4. Choose the `main` branch and `/ (root)`, then save.
5. After GitHub Pages finishes publishing, use the URL shown in repository settings to verify all three pages.

The pages and assets use relative paths, and the site requires no backend. Deployment has not been verified.
