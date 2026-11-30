## Exercise 1

**Question: Your project now has two package.json files: one for the API and one for the client. Why? What would go wrong if you installed React in the API's package.json?**

The project contains two separate programs. The package.json in the root belongs to the backend, the API (Library). The backend talks to the database. The package.json in client belongs to the frontend. It lists react and react-dom as dependencies, and eslint, typescript and vite as devDependencies. This code is run in the browser.

Each program needs its own packages and is started in its own way, so they have separate files. If I installed React in the API's package.json, the API would get a package it never uses. The two projects would be mixed together, so it would be unclear which packages belong to which program.

**Question: What does Vite do for you while you run npm run dev? Try changing a text in App.tsx and saving. What happens in the browser?**

Vite has a temporary web server. The browser cannot run TypeScript, so Vite translates the code to JavaScript. Vite also adds a small piece of code to the page that keeps a connection to the server open.

I changed a text in App.tsx and saved the file. The text in the browser changed without me reloading the page, and the counter kept its value. In the Network tab in Firefox I saw that App.tsx was requested again. I did not see any messages in the WebSocket tab. When I reloaded the page manually, the counter was reset. When I changed main.tsx, the whole page was reloaded. Vite only replace the changed component when it can, and reloads the whole page when it cannot. When only changing the compontent, this is called "hot reload".

Vite is only needed while developing and building. The finished site does not need it when it is served to users.

## Exercise 2

### Exploring the response

`response.data` is the list of books. `response.data.data` is `undefined`, and there is no `total` in my response. My `GET /books` returns a plain array, because I did not do the optional pagination part (`page`, `limit`, `total`) in the earlier assignment. The author's name is inside each book object, in the field `Author` (change this if yours has a different name).

The data is logged twice because React's `StrictMode` (in `main.tsx`) runs every effect twice in development, on purpose, to help find bugs. This does not happen in production.

**Question: In your own words: what is CORS, and why did the browser block the request? Why did the same request work fine in Postman?**

CORS is a security rule in the browser. My client runs on `http://localhost:5173` and my API runs on `http://localhost:3000`. The hostname is the same, but ports are different. The browser only lets a page read responses from its own host and port. If the server say in its response header that another host/port is allowed, then the browser will allow the client to see the response. I'm not using postman. I'm using Insomnium. These are not browsers and they don't have that security feature. They only show the response, they don't run it.

**Question: Why do we write `origin: "http://localhost:5173"` instead of allowing every origin? What would you have to change when the frontend is put online?**

If allowed then any website could make requests to my API from a browser. Allowing only `http://localhost:5173` means that only my own frontend is trusted, which is safer. However, anyone can still make requests against my API using other kind of software, so it is not completely safe.

When the frontend is put online, it will have a different web address, for example `https://mydomain.se`. I would have to change `origin` to that address.
