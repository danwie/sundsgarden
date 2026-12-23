## Exercise 1

**URL of the products endpoint and three fields:**
https://api.practicesoftwaretesting.com/products
The list of products is in the `data` array. Every product has the same fields: id, name, description, price, is_location_offer, is_rental, co2_rating, in_stock, is_eco_friendly, product_image, category, brand.

**Why do the website and the API show the same products?**
When the page loads it sends a request to /products and shows the answer, so both use the same data source.

## Exercise 2

**What do you see in the report? How does it help when a test fails?**
The report lists every test with passed/failed status and how long it took. When a test fails it shows the error, the expected and received values, and the failing line of code, so I can see what went wrong without guessing.

## Exercise 3

**Which status code did you get for the product that does not exist? Is this the code you expected? Why?**
I got 404 with the message "Requested item not found". Yes, I expected it because 404 means the resource does not exist. Another possible code would be 400 or 422 if the API rejected the id as invalid, but this API treats it as simply not found.

## Exercise 4

**Why is it important to test the wrong password and the missing token too, not only the happy path?**
The happy path only shows that login works for the right user. If the API accepted a wrong password or let someone in without a token, anyone could read private data.

Note: The shared demo account was locked (status 423, "contact the administrator"). I fixed it by using an unknown email in the wrong-password test and I also created a separate test account for the other login tests.

## Exercise 5

**Why does an API split a long list into pages?**
If the API sent all products in one response it would be large and slow, and use a lot of server and network resources. With pages the client only gets a small part at a time, so responses are fast.
