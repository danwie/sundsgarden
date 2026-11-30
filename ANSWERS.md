## Exercise 1

**Question: Your project now has two package.json files: one for the API and one for the client. Why? What would go wrong if you installed React in the API's package.json?**

The project contains two separate programs. The package.json in the root belongs to the backend, the API (Library). The backend talks to the database. The package.json in client belongs to the frontend. It lists react and react-dom as dependencies, and eslint, typescript and vite as devDependencies. This code is run in the browser.

Each program needs its own packages and is started in its own way, so they have separate files. If I installed React in the API's package.json, the API would get a package it never uses. The two projects would be mixed together, so it would be unclear which packages belong to which program.

**Question: What does Vite do for you while you run npm run dev? Try changing a text in App.tsx and saving. What happens in the browser?**

Vite has a temporary web server. The browser cannot run TypeScript, so Vite translates the code to JavaScript. Vite also adds a small piece of code to the page that keeps a connection to the server open.

I changed a text in App.tsx and saved the file. The text in the browser changed without me reloading the page, and the counter kept its value. In the Network tab in Firefox I saw that App.tsx was requested again. I did not see any messages in the WebSocket tab. When I reloaded the page manually, the counter was reset. When I changed main.tsx, the whole page was reloaded. Vite only replace the changed component when it can, and reloads the whole page when it cannot. When only changing the compontent, this is called "hot reload".

Vite is only needed while developing and building. The finished site does not need it when it is served to users.

## Exercise 2

**Explore the object in the console, like in the video. Log `response.data`, then `response.data.data`. Which one is the list of books? Where do you find `total`? And where is the author's name?**

`response.data` is the list of books. `response.data.data` is `undefined`, and there is no `total` in my response. My `GET /books` returns a plain array, because I did not do the optional pagination part in the earlier assignment. The author's name is inside each book object, in the field `author`.

**Question: In your own words: what is CORS, and why did the browser block the request? Why did the same request work fine in Postman?**

CORS is a security rule in the browser. My client runs on `http://localhost:5173` and my API runs on `http://localhost:3000`. The hostname is the same, but ports are different. The browser only lets a page read responses from its own host and port. If the server say in its response header that another host/port is allowed, then the browser will allow the client to see the response. I'm not using postman. I'm using Insomnium. These are not browsers and they don't have that security feature. They only show the response, they don't run it.

**Question: Why do we write `origin: "http://localhost:5173"` instead of allowing every origin? What would you have to change when the frontend is put online?**

If allowed then any website could make requests to my API from a browser. Allowing only `http://localhost:5173` means that only my own frontend is trusted, which is safer. However, anyone can still make requests against my API using other kind of software, so it is not completely safe.

When the frontend is put online, it will have a different web address, for example `https://mydomain.se`. I would have to change `origin` to that address.

## Exercise 3

**Question: Why does React need a `key` on every item in a list? Why is `book.id` a better key than the index, especially once you can delete books?**

React needs a key to know which element in the list is which, so it can change the right place when the list changes. The index is not stable: if I delete the first book, all the books after it get a new index. This can mix up things like input values or an open edit form. an id stays the same for a book for as long as it exists.

**Question: Explain in your own words what `useState` and `useEffect` do in this component. What would happen if you removed the empty array `[]` from `useEffect`?**

`useState` gives the component a memory. The value is kept in memory as long as the page is open, and when I call `setBooks`, react draws the component with the new value. If the page is reloaded, the memory is emptied. Each tab of the same page has its own memory.

`useEffect` tells React to run code after the component has been drawn. The empty array `[]` means: run once, when the component is loaded. Without it, the effect runs in a loop, because setBooks redraw the component every time. It is also possible to use [value], so that react runs the code when the page has been draw and if the value has changed. A downside to using useEffect is that the data arrives after the page has been drawn, so the user will notice a delay on the screen.

## Exercise 4

**Try `setBooks([...books, response.data])` instead and see what happens to the author's name.**

Await fetchBooks() fetches the whole list again from GET /books, and the author is included. setBooks only stores the response from the POST, and that response does not include the author.

**Question: What does `event.preventDefault()` do? Remove it and test. What happens, and why?**

When I submitted the form, the whole page reloaded. A question mark appeared in the URL. The book was not saved in the database. The form was emptied. preventDefault() turns off the default behaviour. When on, both the default behaviour and our custom behaviour is run. But the page reload is quick, so the book isn't saved.

**Question: Why does the dropdown use the author's `id` as value and not the name? What could go wrong if the user typed the `author_id` by hand?**

The id is unique. It is better to send it than to send a name. And you avoid misspellings and other mistakes if the list with ids is created automatically. If the author_id is typed by hand, the book may not be created at all (400 error).

**Question: Your book rules now live in two places: `src/schemas.ts` in the API and `client/src/schemas.ts` in the client. What could go wrong when someone changes one and forgets the other? Can you think of a way to keep them in one place?**

The most important thing is that the server has the rules, so that nothing is created or changed by mistake. It is good that the client has the rules too, but it is not strictly necessary. The server should never trust data from the client, because the data can be altered or sent in with other tools. However, it is good to have the same validation on both the client and the server, because it gives a better user experience. If the rules differ, users can become frustrated when the system does not work as expected. Invalid data can end up in the database, but only if the server has too little validation, as my API has today. I suggest a shared Zod library used by both the client and the server, so that the rules are defined in one single place.

## Exercise 5

**Question: Explain what `books.filter((book) => book.id !== id)` does, step by step. Why do we make a new array instead of removing the book from the old one?**

filter goes through every book in the list and creates a new list. In this case, we look at each book's id and compare it with the id we deleted. All books whose id does not match the deleted id are kept. We make a new array instead of changing the old one because React compares the old and the new array. If we change the old array, it is still the same array, so React does not see a change and the screen is not updated. With setBooks, we give React the new array.

**Question: What happened when you deleted a book with a loan, and why? What should the user see on the page in that case?**

I clicked Delete and got a question asking if I really wanted to delete the book. I answered yes, but the book did not disappear. The reason is that the book was already on loan. This should really have been clear directly in the list of books, or the list should not contain books that are on loan. But either way, I should have gotten an error message on the screen explaining that I cannot delete the book because it is on loan. I did not get any error message. I didn't get anything in Sentry, but I think it is because I have a ad blocker.

## Exercise 6

**Question: What's the difference between `PUT` and `PATCH`? What happens with `PUT` if the client forgets to send `genre`? And with `PATCH`?**

PUT replaces all fields of the book, and PATCH changes only the fields that are sent. When I sent a PUT without genre, my API answered 400 Genre missing and nothing was saved. When I send a PATCH without genre, the genre is not changed. But other values that I send in are changed.

**Question: Why does the edit form fit `PUT` better than `PATCH`? Can you think of a button on the page where `PATCH` would fit better?**

The edit form always sends all four fields, so the whole book is replaced, which fits PUT. PATCH would fit better for a button that changes only one field.
