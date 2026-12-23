## Exercise 1

**URL of the products endpoint and three fields:**
https://api.practicesoftwaretesting.com/products
The list of products is in the `data` array. Every product has the same fields: id, name, description, price, is_location_offer, is_rental, co2_rating, in_stock, is_eco_friendly, product_image, category, brand.

**Why do the website and the API show the same products?**
When the page loads it sends a request to /products and shows the answer, so both use the same data source.

## Exercise 2

**What do you see in the report? How does it help when a test fails?**
The report lists every test with passed/failed status and how long it took. When a test fails it shows the error, the expected and received values, and the failing line of code, so I can see what went wrong without guessing.
