# simple-node-be

Brief Node.js + Express backend for a simple product API.

**Tech Stack**
- Node.js
- Express
- Built-in `crypto` for UUID generation

**Install**
Run in project root:

```bash
npm install
```

**Start**
- Run directly with Node:

```bash
node server.js
```

- Or with nodemon for development:

```bash
npx nodemon server.js
```

**Environment**
- Optional `PORT` environment variable (defaults to 3000 in code if present).
- Add a `.env` file if you need to store secrets; `.gitignore` already ignores `.env`.

**Project structure**
- `server.js` — entrypoint
- `routes/` — route modules (`productRoutes.js`, `authRoutes.js`)
- `middleware/` — middleware (`auth.js`)
- `data/` — in-memory data (`products.js`, `user.js`)

**APIs (summary)**
- `GET /products` — list products (authentication required)
- `GET /products/:id` — get product by id (authentication required)
- `POST /products` — add a product (body: `productname`, `price`; authentication required)

**Notes**
- The project uses an `authenticate` middleware; include the required auth header when calling protected endpoints.
- If you want me to commit `README.md` here, tell me to initialize/commit — otherwise run the commands below.

**Commit example**

```bash
git add README.md
git commit -m "docs: add README"
git push
```
