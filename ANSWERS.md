## Exercise 1

**Question: Your project now has two package.json files: one for the API and one for the client. Why? What would go wrong if you installed React in the API's package.json?**

The project contains two separate programs. The package.json in the root belongs to the backend, the API (Library). The backend talks to the database. The package.json in client belongs to the frontend. It lists react and react-dom as dependencies, and eslint, typescript and vite as devDependencies. This code is run in the browser.

Each program needs its own packages and is started in its own way, so they have separate files. If I installed React in the API's package.json, the API would get a package it never uses. The two projects would be mixed together, so it would be unclear which packages belong to which program.

**Question: What does Vite do for you while you run npm run dev? Try changing a text in App.tsx and saving. What happens in the browser?**

Vite has a temporary web server. The browser cannot run TypeScript, so Vite translates the code to JavaScript. Vite also adds a small piece of code to the page that keeps a connection to the server open.

I changed a text in App.tsx and saved the file. The text in the browser changed without me reloading the page, and the counter kept its value. In the Network tab in Firefox I saw that App.tsx was requested again. I did not see any messages in the WebSocket tab. When I reloaded the page manually, the counter was reset. When I changed main.tsx, the whole page was reloaded. Vite only replace the changed component when it can, and reloads the whole page when it cannot. When only changing the compontent, this is called "hot reload".

Vite is only needed while developing and building. The finished site does not need it when it is served to users.
