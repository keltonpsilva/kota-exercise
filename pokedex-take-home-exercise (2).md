# Pokedex Take-Home Exercise

## Overview

Build a small Pokedex application that implements 1–2 features from the list below. The goal is to see how you think about building a product end-to-end  - from data modeling and API design on the backend to presenting a usable interface on the frontend.

**Time expectation:** We respect your time. Please spend no more than **2–3 hours** on this. We'd rather see one feature done thoughtfully than two features done halfway.

## Tech Stack

**Your choice of tech stack doesn't matter.** Use whatever languages, frameworks, and tools you're most productive in. That said, we expect you to be able to **talk through your backend technology choices in depth** during the follow-up conversation  - why you picked what you picked, what trade-offs you considered, and what you'd do differently at scale.

## Data Source

Use the **PokeAPI** as your data source:

- **Base endpoint:** `https://pokeapi.co/api/v2/pokemon`
- **Full API documentation:** [https://pokeapi.co/docs/v2](https://pokeapi.co/docs/v2)

Browse the docs to find the relevant endpoints for the feature(s) you choose. The API is free, public, and requires no authentication. Note that it is rate-limited, so consider how your backend handles that.

## Choose Your Feature(s)

Pick **1–2 features** from the list below. If you pick two, they don't need to integrate with each other  - treat them as independent features if that's simpler.

### 1. Pokemon Team Builder

Let users assemble a team of up to 6 Pokemon. Display type coverage analysis for the team  - which types the team is strong against, weak against, and has no coverage for. This involves fetching Pokemon and type data, storing team state, and computing type matchups on the backend.

**Relevant API resources:** `/pokemon`, `/type`, `/pokemon-species`

### 2. Search & Filter with Pagination

Build a browsable Pokedex with search by name, filtering by type/ability/generation, and paginated results. The backend should handle the query logic, decide what to cache or pre-fetch from the PokeAPI, and serve results efficiently.

**Relevant API resources:** `/pokemon`, `/type`, `/ability`, `/generation`

### 3. Pokemon Comparison Tool

Let users select 2–3 Pokemon and compare them side-by-side  - base stats (HP, attack, defense, etc.), abilities, and type effectiveness. The backend should normalize the data from multiple API calls into a clean comparison payload.

**Relevant API resources:** `/pokemon`, `/type`, `/stat`

### 4. Evolution Chain Explorer

Given a Pokemon, display its full evolution chain including evolution conditions (level threshold, item required, trade, friendship, etc.). The backend should resolve the nested evolution-chain API response and flatten it into a structure the frontend can easily render.

**Relevant API resources:** `/pokemon-species`, `/evolution-chain`, `/item`

### 5. Favorites / Collection Tracker

Users can browse Pokemon and mark them as "caught" or "favorite." The backend persists this data (in-memory, SQLite, or any store you prefer) and exposes endpoints for CRUD operations plus summary stats  - e.g., how many Pokemon the user has caught, percentage by generation, etc.

**Relevant API resources:** `/pokemon`, `/pokemon-species`, `/generation`

## What We're Looking For

### Backend (primary focus)

- **API design:** Clean, well-structured endpoints. RESTful or GraphQL  - your call, but be ready to explain why.
- **Data modeling:** How you represent and transform the data from PokeAPI into something your frontend consumes.
- **Architecture decisions:** Separation of concerns, error handling, and how you'd think about caching, rate limiting, or scaling if this were a real product.
- **Code quality:** Readable, well-organized code. Tests are a plus but not required given the time constraint.

### Frontend (required, but secondary focus)

We need a working frontend to see the feature in action, but we're not grading you on pixel-perfect UI. A clean, functional interface is enough. During the follow-up, we'll ask if you're comfortable walking through your frontend decisions. If frontend isn't your strength, that's completely fine  - as long as you can describe the **product thinking** behind what you built and why the user experience works the way it does.

### Product Thinking

Regardless of which feature you pick, we want to hear how you thought about it as a product:

- Why did you pick this feature?
- What trade-offs did you make in the 2–3 hour window?
- What would you add or change with more time?
- How would your architecture evolve if this needed to support thousands of users?

## Submission

1. Push your code to a **public or private GitHub repository** (if private, add the reviewers we've shared with you).
2. Include a **README** with:
   - Which feature(s) you chose and why
   - How to run the project locally
   - Any architectural decisions worth calling out
   - What you'd do with more time

## Follow-Up Session (~1.5 hours)

After you submit, we'll schedule a **~1.5 hour live session** where we'll:

1. **Walk through your code**  - we'll ask you to explain your architecture, key decisions, and trade-offs.
2. **Build a new feature together**  - we'll ask you to implement an additional feature that's adjacent to what you built. This feature won't be from the list above, but it will be related to your submission, so you won't need to start from scratch. The goal is to see how you work in real time  - how you think through a problem, navigate your own codebase, and extend it.

Make sure your local dev environment is ready to go and that you can run the project live during the session.

Good luck, and have fun with it.
