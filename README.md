# PTNK Newspaper

A simple newspaper website built with [Payload CMS](https://payloadcms.com/) and [Next.js](https://nextjs.org/).

## Features

- CRUD operations for articles/posts
- Rich text editing
- Authentication and user management
- Admin panel for managing content
- Dark mode / light mode support
- Server-side rendering

## Getting Started

Install dependencies:

```bash
yarn install
```

Set up environment variables by creating a `.env` file based on the provided `.env.example`.

```bash
cp .env.example .env
```

Build server:

```bash
yarn build
```

Run server:

```bash
yarn start
```

The server should now be running at [http://localhost:3000](http://localhost:3000).

Admin panel is available at [http://localhost:3000/admin](http://localhost:3000/admin).

Default admin credentials:

- Email: `a@gmail.com`
- Password: `123`
