# ScholarStream - Scholarship Management Platform

A full-stack MERN application connecting students with scholarship opportunities
worldwide.

## Tech Stack

- **Frontend:** React, Vite, Tailwind CSS, DaisyUI, Framer Motion
- **Backend:** Node.js, Express.js
- **Database:** MongoDB
- **Authentication:** Firebase Auth + JWT
- **Payment:** Stripe
- **Deployment:** Netlify (Frontend), Vercel (Backend)

## Project Structure

```
project/
├── backend/
│   ├── models/          # MongoDB models
│   ├── routes/          # API routes
│   ├── middleware/      # Auth middleware
│   ├── server.js        # Express server
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/  # Reusable components
│   │   ├── pages/       # Page components
│   │   ├── layouts/     # Layout components
│   │   ├── context/     # React context
│   │   ├── firebase/    # Firebase config
│   │   └── utils/       # Utility functions
│   └── package.json
└── README.md
```

Live Link: `https://celebrated-kataifi-ce5475.netlify.app/`

## Features

### Public Pages

- **Home:** Hero section, top scholarships, success stories, FAQ
- **All Scholarships:** Search, filter, sort, and pagination
- **Scholarship Details:** Full scholarship information with reviews

### Authentication

- Email/Password registration and login
- Google Social Login
- JWT token-based authentication
- Password validation (min 6 chars, 1 capital, 1 special)

### Payment System

- Stripe integration for secure payments
- Payment success/failure handling
- Application creation on payment

### Role-Based Dashboards

#### Admin Dashboard

- Profile management
- Add/Manage scholarships
- Manage users (change roles, delete)
- Analytics with charts

#### Moderator Dashboard

- Profile management
- Manage applications (view, update status, add feedback)
- Manage reviews (delete inappropriate reviews)

#### Student Dashboard

- Profile management
- My Applications (view, edit, delete, pay)
- My Reviews (add, edit, delete reviews)
- Add reviews only for completed applications

## Database Collections

1. **Users:** name, email, photoURL, role (Student/Moderator/Admin)
2. **Scholarships:** Complete scholarship information
3. **Applications:** Student applications with status and payment info
4. **Reviews:** User reviews for scholarships

## Deployment

### Backend (Vercel)

1. Push code to GitHub
2. Connect repository to Vercel/Render
3. Set environment variables
4. Deploy

### Frontend (Nelify)

1. Push code to GitHub
2. Connect repository to Vercel
3. Set build command: `npm run build`
4. Set output directory: `dist`
5. Set environment variables
6. Deploy

## Notes

- Default user role on registration: **Student**
- Students can only review scholarships with completed applications
- Payment is required before application submission
- Moderators can update application status and add feedback
- Admins have full access to manage platform
