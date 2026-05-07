[![Review Assignment Due Date](https://classroom.github.com/assets/deadline-readme-button-22041afd0340ce965d47ae6ef1cefeee28c7c493a6346c4f15d667ab976d596c.svg)](https://classroom.github.com/a/ei0W76UG)
# Project Name
Athens Coffee & Study Spot Finder

##  Overview

This repository represents the culminating project for CSCI 4300 – Web Programming at UGA.  
Our team collaboratively designed, developed, and deployed this full-stack web application using React + Next.js, Node.js and MongoDB. 

---

## Our Team
Group 18

| Member Name      | GitHub Username      | Role                 |
|------------------|----------------------|----------------------|
| Andrew Niemann   | andrew-niemann       | Project Leader       |
| Ryan Swingler    | r-swing              | Project Manager      |
| Meghana Gotety   | meghanag5            | Communication Leader |
| Meghana Gotety   | meghanag5            | GitHub Captain       |

---

## Project Features

- Authentication & Authorization** (login/sign-up, protected routes)  
- Middleware or Route Protection** for authenticated users  
- CRUD operations** using a database or API  
- Responsive UI** & dynamic navigation bar  

---

## Repository Structure

```
|── {Study Spotter}
|  frontend
|    └── lib → mongodb.ts
|    └── models → Mongoose schemas / MongoDB models
|        └── Item.ts
|        └── User.ts
|    └── public → jpg pictures/svg files
|    └── src
|        └── actions - index.ts: Logs the user out w/NextAuth
|        └── app - App Router pages & API routes
|             └── add-item → page.tsx
|             └── api
|                  └── auth
|                       └── [...nextauth] → route.ts
|                       └── signup → route.ts
|                  └── items
|                       └── [id]
|                            └── reviews → route.ts
|                       └── route.ts
|                  └── users / reviews → route.ts
|             └── home → page.tsx
|             └── login → page.tsx
|             └── profile → page.tsx
|             └── signup → page.tsx
|        └── components → AddItemButton.tsx, Navbar.tsx, SpotCard.tsx
|        └── data
|             └── spots.ts
|    └── .env → mongoDB info
|── design - mockups.md 
|── images - mockup images, etc.
└── status - WEEKLY_STATUS.md

```

---

## Tech Stack

| Layer             | Technology                                   |
|-------------------|----------------------------------------------|
| Frontend          | React + Next.js (App Router)                 |
| Backend           | Next.js API Routes / Node.js                 |
| Database          | MongoDB + Mongoose                           |
| Styling           | Tailwind CSS                                 |
| Authentication    | NextAuth.js                                  |

---

## Run the development server

```
npm run dev
```

The project should now be running at:
    http://localhost:3000

## API Endpoints

| Method      | Endpoint             | Description            |
| ----------- | -------------------- | ---------------------- |
| GET         | /api/items           | Fetch all items        |
| POST        | /api/items           | Create a new item      |
| GET         | /api/items/[id]      | Get item by ID         |
| PUT         | /api/items/[id]      | Update item by ID      |
| DELETE      | /api/items/[id]      | Delete item by ID      |
| POST         | /api/items/[id]/reviews | get reviews for item |
| PUT        | /api/items/[id]/reviews/[reviewid] | update a review |
| DELETE     | /api/items/[id]/reviews/[reviewid] | delete a review |
| GET        | /api/users/favorites | get favorites |
| DELETE     | /api/users/favorites | delete favorite |
| GET        | /api/users/reviews   | get reviews |
| POST       | /api/auth/signup     | creates user |
| GET        | /api/auth/[...nextauth] | signs user in |
| POST       | /api/auth/[...nextauth] | creates token |
| GET        | /api/google | gets google reviews externally |
| GET        | /api/google/[placeId]  | gets review from specific google place | 

## Database Models
User
| Field    | Type   | Description     |
| -------- | ------ | --------------- |
| username | String | username        |
| email    | String | Unique email    |
| password | String | Hashed password |
| favorites| array  | array of favorite places |

Items
| Field     | Type     | Description  |
| --------  | ---------| -------------|
| cafeName  | String   | cafe name    |
| address   | String   | Address      |
| category  | String   | type of location |
| amenities | object   | types of amenities location has |
| reviews   | array    | list of reviews |
| createdBy | String   | email of who posted location |
| createdAt | Date     | when spot was posted |
| updatedAt | Date     | last update |

## Client Routes
| Route         | Description        |
| ------------- | -----------------  |
| `/`           | Homepage           |
| `/login`      | User login         |
| `/profile`    | User profile       |
| `/add-item`   | Route to add items |
| `/items/[id]` | old specific location page |
| `/places/[placeid]` | specific location page |
| `/signup`     | register page |
| `/not-found`  | not found page |

## Future Improvements
- Ryan: In the future, I would probably start working on and planning features of the website sooner. There were times when I waited to start working on things, and it would've been easier and less stressful had I started earlier.
- Meghana: I think in the future it would help to decide ahead of time what each person is responsible for. Everyone did a good job taking initiative, but it sometimes got confusing what to work on since we were just picking up whatever wasn’t done yet. Having clearer roles would make things more organized and avoid overlap or confusion.
- Andrew: I think communitaiton could be better on what features we want and how we want them implemented; otherwise it was good!

## Acknowledgements
- Ryan: I'd like to thank Meghana for setting up the initial layout of the website in Figma and adding so many useful features such as the add-item form, fixing the UI, and implementing authorization. I'd also like to give kudos to Andrew for setting up the backend/database of the website and getting it to work with MongoDB. Everyone did such a great job, thanks guys!

- Meghana: This was the best group I had in terms of group projects, Ryan and Andrew were great about taking initiative and always so easy to communicate with and easily reachable. Everyone did their part and made this project a breeze.

- Andrew: Both Ryan and Meghana did a fantastic job and always did what they said they would do in a quality manner and always on time. I am very thanful for their participation on this project.
