1. Design Document
Wireframe / Sketch (Explained Simply)

I designed the layout myself based on how real news websites look.
The structure I planned:

 ----------------------------------------------------
| Header (Logo + Categories)                        |
 ----------------------------------------------------
| Hero Section – 1 Big Featured News                |
 ----------------------------------------------------
| Trending Section – Horizontal Cards               |
 ----------------------------------------------------
| Latest News – Grid layout                         |
 ----------------------------------------------------
| Footer                                            |
 ----------------------------------------------------

Why this layout?

A single hero section at the top highlights the main story.

A three-column grid gives a balanced look for daily news.

The footer remains sticky so it always stays at the bottom.


2. Layout Decisions
Columns

I chose 3 columns for desktop because:

It looks organized

It resembles modern news portals

Cards fit better visually

On mobile, it automatically becomes 1 column for readability.

Sections

I separated the homepage into:

Hero

Trending

Latest News

This separation makes the page feel structured and professional.

Highlighting Top Stories

The top story gets:

Larger image

Bigger font

Full-width layout


3. Data Fetching Strategy

I decided to use getServerSideProps because:

✔ Latest data needed every time

News updates constantly, so fetching on every page load gives fresh content.

✔ API key remains secure

It stays on the server instead of exposing it to the browser.

✔ I don’t need caching

Unlike blogs, news shouldn’t be static for long.

Tradeoffs

Slightly slower due to fresh fetch

More server-side work



4. Code Explanation

I structured everything into reusable components.

Components I created myself
Component	What I built it for
Navbar.js	Logo + category navigation
Footer.js	Sticky footer layout
NewsCard.js	Uniform card design for all articles
Hero.js	Large top section for most important article
Loader.js	Loading shimmer effect
ErrorState.js	“No news available” fallback
Dynamic Article Page	/news/[id].js for article detail
Data Model I used

I kept the article structure simple:

{
  title: "",
  urlToImage: "",
  description: "",
  content: "",
  publishedAt: "",
  url: "",
  source: { name: "" }
}


This was enough to render cards and full article pages.



5. Challenges I Faced & How I Solved Them
1. Image Optimization Errors

NewsAPI sends images from many domains.
Next.js blocked them.

Solution (I fixed):
Manually added allowed domains in next.config.js.

2. “No Articles” issue

Some categories returned empty data.

Solution:
I created a fallback UI:

No news available right now.

3. CSS Not Applying

Tailwind wasn’t loading originally.

Fix I implemented:
Added a missing _app.js and imported:

import "../styles/globals.css";

4. Header/Footer Duplicating

Because they were included in both _app.js and individual pages.

Fix:
Kept them only in _app.js.

5. Responsive Issues

Some cards were too large on mobile.

Fix:
Used Tailwind classes like:

w-full
object-cover
line-clamp
grid-cols-1 md:grid-cols-3


Now everything adjusts smoothly.



Part C – Testing / Edge Cases

I tested the app with different article sets and possible issues.

1. Missing Image

Some articles had no image.

Fix:
Show a placeholder.

2. API returns 0 articles

This happened with some categories.

Behavior:
A friendly “No news available” message is shown.

3. Very Long Titles

Long titles sometimes overflow.

Fix:
Used line-clamp to cut them to 2–3 lines.

4. Network Error

If the API fails:

An error message is shown

The app doesn’t crash

5. Loading State

While waiting for NewsAPI, shimmer cards are displayed.



Part D – AI Use + Reflection

AI was used only for:

Small syntax corrections

Suggestions for fixing image domain errors

Basic layout ideas

Some Tailwind class combinations

Helping write this documentation

Where AI Suggestions Were Not Perfect

Some AI answers were incorrect, such as:

Suggesting app/ router instead of pages/ router

Missing some required domains for images

Creating code that didn’t match my folder structure

I manually corrected these problems.

How I validated AI Output

Tested everything manually in browser

Checked errors in terminal

Compared with official Next.js docs

Adjusted code to match my project’s structure

What I customized myself

Rewrote the navbar

Added “Aditya News” branding

Simplified categories

Created a sticky footer

Designed the entire UI manually

Implemented the real NewsAPI data

Styled the hero and cards consistently
