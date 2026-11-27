# My Blog

A React blog app built with Vite and React Router. Posts, authors and comments come from the [JSONPlaceholder](https://jsonplaceholder.typicode.com) API.

## Guest login

Use this account to log in and explore the full app:

| Username | Password |
|---|---|
| `guest` | `guest123` |

## Run locally

```bash
npm install
npm run dev
```

Then open the local URL Vite prints.

## Features

- **Landing page** (`/`) that introduces the blog, with Login and Explore Blog buttons.
- **Login and logout**, with the login state managed through `useContext` (`src/context/`). The login status stays across page refreshes.
- **Protected blog list** (`/posts`): guests are sent to the login page and brought back after logging in.
- **Comments for logged-in users only**: guests see a message asking them to log in. Comments are posted under the logged-in username.
