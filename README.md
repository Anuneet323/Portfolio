# Anuneet Singh Chauhan — Developer Portfolio 🚀

Personal full-stack developer portfolio built with modern web technologies and a complete admin dashboard to manage all content dynamically.

This project showcases my projects, skills, certifications, and contact details, and is designed to be fast, responsive, and production-ready.

---

## ✨ Features

- Modern responsive UI with parallax hero section
- Admin dashboard to manage:
  - Projects
  - Tech Stack
  - Certifications
  - About section
  - Contact details
- Authentication with Clerk
- Image uploads using Cloudinary
- Contact form with SMTP email support
- SEO optimized metadata and social previews
- Optional custom cursor effects

---

## 🛠 Tech Stack

- **Frontend:** Next.js (App Router), React, TypeScript, Tailwind CSS
- **Backend:** Prisma ORM, MongoDB Atlas
- **Auth:** Clerk Authentication
- **Media Storage:** Cloudinary
- **State Management:** React Query
- **Deployment:** Vercel

---

## 🌐 Live Demo

👉 https://your-vercel-url.vercel.app  
*(update after deployment)*

---

## 📦 Local Setup

### 1. Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/portfolio.git
cd portfolio
2. Install Dependencies
bash
Copy code
npm install
3. Environment Variables
Create a .env file in the root directory:

env
Copy code
DATABASE_URL=

NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=
NEXT_PUBLIC_UPLOAD_PRESET=

NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=

NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/

ADMIN_USER_ID=
SITE_URL=http://localhost:3000
⚙ Service Configuration
MongoDB Atlas
Create cluster

Allow IP: 0.0.0.0/0

Add DB user with read/write permissions

Use connection string in DATABASE_URL

Cloudinary
Create account

Create unsigned upload preset

Set folder name (optional)

Add values to .env

Clerk Authentication
Create Clerk application

Enable Google login

Add keys to .env

To set admin user:

Run app

Login using your account

Go to Clerk Dashboard → Users → copy User ID

Add to .env as ADMIN_USER_ID

Restart server

SMTP Contact Email (Gmail)
Enable 2-Step Verification

Generate App Password

Add SMTP details from admin dashboard → Contact section

▶ Run Project
bash
Copy code
npm run dev
Open:

arduino
Copy code
http://localhost:3000
🚀 Deployment (Vercel)
Push project to GitHub

Import repo into Vercel

Add same .env variables in Vercel project settings

Deploy

📌 Notes
Parallax hero section appears when 4 or more projects are added.

All homepage content is controlled from admin dashboard.

Designed for resume, internships, and job applications.

📫 Contact

Anuneet Singh Chauhan
Email: your-email@example.com

LinkedIn: https://linkedin.com/in/your-profile

GitHub: https://github.com/YOUR_USERNAME


---

# ✅ AFTER REPLACING README — PUSH TO GITHUB

```bash
git add README.md
git commit -m "Update README for personal portfolio"
git push origin master
