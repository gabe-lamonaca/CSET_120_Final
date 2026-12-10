THE MAFIA — JSON MENU FILES

FILES
- menu.html: customer-facing menu page.
- menu.js: reads menu.json and builds the menu on the page.
- menu.json: menu categories, items, descriptions, prices, and image paths.
- style.css: copy your existing cleaned-up Mafia stylesheet into this folder.

SETUP
1. Put menu.html, menu.js, menu.json, and style.css in the same website folder.
2. Make an "images" folder beside them.
3. Add your food photos there, using the filenames in menu.json, or change the image paths in menu.json.
4. Make sure the stylesheet is named exactly style.css.
5. Run the site through a local web server or upload it to your web host. Browsers generally block fetch() from reading JSON when an HTML file is opened directly with file://.

EDITING THE MENU
Open menu.json to add, edit, or remove menu items. Keep valid JSON syntax:
- Use double quotes around property names and text.
- Separate properties with commas.
- Prices must be numbers, without a dollar sign.
- Each item should have id, name, description, price, and image.

The menu data in this package is sample content. Replace it with your actual menu.
