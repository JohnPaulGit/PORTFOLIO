# John Paul E. Cedenio | Portfolio

A personal portfolio for John Paul E. Cedenio, a second-year BSIT student and aspiring web and software developer. It introduces me, shares my interests and skills, showcases projects and coursework, and provides ways to get in touch.

## Pages

- **Home** (`index.html`) — Introduction, skills, hobbies, and achievements.
- **About** (`pages/about.html`) — Background, education, training, and tools.
- **Projects** (`pages/projects.html`) — Featured projects and Event-Driven Programming activities.
- **Contact** (`pages/contact.html`) — Contact details, phone-copy button, and an interactive map.
- Each page footer links to the source of its background image and credits the photographer when known.

## Background image sources

- **Home:** [Vimal S on Unsplash](https://unsplash.com/photos/a-planet-with-clouds-and-water-GBg3jyGS-Ug)
- **About:** [Source image](https://static.wixstatic.com/media/3dcdde_e6b2d795829141608f6940d54d6eaba5~mv2.jpg/v1/fill/w_1225,h_663,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/3dcdde_e6b2d795829141608f6940d54d6eaba5~mv2.jpg) — photographer unknown; it may be NASA.
- **Contact:** [NASA on Unsplash](https://unsplash.com/photos/photo-of-outer-space-Q1p7bh3SHj8)
- **Projects:** [Aashish Chandra on Unsplash](https://unsplash.com/photos/earth-from-space-with-a-light-streak-BKl2kK4YAbE)

## Projects and activities

- **AniLend** — Agricultural equipment rental interface.
- **Library Book Return Tracker** — Java desktop application.
- **Event-Driven Programming Activities 1–11** — Course exercises covering HTML, JavaScript, loops, forms, and browser events.
- **API activity** — Not included yet; it will be added when ready.

Activities 1–11 use the shared dark color theme in `assets/event-activities/event-driven/theme.css`.

Activity preview images are stored in `assets/images/activities/`. The overview image is `activities-overview.png`.

## Technologies

- HTML, CSS, and JavaScript
- Leaflet and OpenStreetMap for the Contact page map
- Inter and Space Grotesk fonts from Google Fonts

The fonts, Leaflet library, and map tiles load from external services, so an internet connection is needed for those resources.

## Run locally

No build step or package installation is required.

1. Open this project folder in VS Code.
2. Open `index.html` in a browser, or use the Live Server extension.

## Project structure

```text
PORTFOLIO/
├── assets/
│   ├── event-activities/
│   │   └── event-driven/    Course activity files
│   └── images/
│       └── activities/      Activity screenshots and overview image
├── pages/
│   ├── about.html
│   ├── contact.html
│   ├── map.css
│   ├── map.js
│   └── projects.html
├── index.html
├── script.js
├── styles.css
└── README.md
```

## Before publishing

- Replace the placeholder second Vercel project link in `pages/projects.html`. Its preview image path also needs a real image.
- Activity 3 uses original abstract gallery illustrations; replace them with your own licensed character images if you want specific characters pictured.
- Add the missing supporting files referenced by the coursework: Activities 2 and 3 use images, Activity 4 links to additional pages, and Activities 8 and 9 reference stylesheets.
- Add the API activity when it is ready.
