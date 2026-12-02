# Fullstack Todo App

A modern full-stack Todo application built with Next.js, TypeScript, MongoDB, and Prisma. It provides a clean interface for managing daily tasks, with authentication and a responsive user experience.

## 🚀 Live Demo

[View Live Demo](https://fullstake-todo-pj8a.vercel.app/)

## 📂 GitHub Repository

[View Source Code](https://github.com/mo7amedahmed1214/fullstake_todo)

## ✨ Features

- **Authentication:** Secure user authentication using Clerk.
- **Task Management:** Create and delete tasks.
- **Task Status:** Track task completion status.
- **User-Based Data:** Associate tasks with authenticated users.
- **Form Validation:** Validate user input using React Hook Form and Zod.
- **Responsive UI:** Clean and responsive interface built with Tailwind CSS and shadcn/ui.
- **Dark Mode:** Theme switching support.
- **Database Integration:** Store and retrieve tasks using MongoDB and Prisma ORM.
- **Loading & Error Handling:** Provide feedback during application operations.

## 🛠️ Tech Stack

| Technology      | Purpose                                      |
| --------------- | -------------------------------------------- |
| Next.js 16      | React framework and application architecture |
| React 19        | UI development                               |
| TypeScript      | Static typing                                |
| Tailwind CSS 4  | Styling                                      |
| shadcn/ui       | UI components                                |
| Base UI         | Accessible UI primitives                     |
| Clerk           | Authentication and user management           |
| MongoDB         | NoSQL database                               |
| Prisma ORM      | Database access and data modeling            |
| React Hook Form | Form state management                        |
| Zod             | Schema validation                            |
| Lucide React    | Icons                                        |
| next-themes     | Theme management                             |

## 📁 Project Structure

```text
fullstake_todo/
├── actions/          # Server Actions
├── app/              # Next.js App Router
├── components/       # Reusable UI components
├── interfaces/       # TypeScript interfaces
├── lib/              # Shared utilities and configuration
├── prisma/           # Prisma schema and seed
├── providers/        # Application providers
├── public/           # Static assets
├── middleware.ts     # Clerk middleware (or proxy.ts)
├── package.json
└── README.md
```

## ⚙️ Getting Started

Follow these steps to run the project locally.

### 1. Clone the repository

```bash
git clone https://github.com/mo7amedahmed1214/fullstake_todo.git
```

### 2. Navigate to the project directory

```bash
cd fullstake_todo
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the project root and add the following variables:

```env
DATABASE_URL="your_mongodb_connection_string"

NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY="your_clerk_publishable_key"

CLERK_SECRET_KEY="your_clerk_secret_key"
```

Replace the placeholder values with your actual MongoDB and Clerk credentials.

### 5. Generate Prisma Client

```bash
npx prisma generate
```

### 6. Sync the database schema

```bash
npx prisma db push
```

### 7. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

Built with ❤️ using Next.js and TypeScript.
