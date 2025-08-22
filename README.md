# 🎨 Color Changer

This project is a simple **interactive color changer** built with HTML, CSS, and JavaScript.  
It displays a box whose background color changes randomly every time you click a button.

---

## 🚀 Features
- A color box that starts with a default color.
- A "Change Color" button that updates the box with a **randomly generated hexadecimal color**.
- Smooth animation for the box size and rotation on page load.

---

## 🛠️ Why Hexadecimal Instead of RGB?
- **Hexadecimal (`#RRGGBB`)** is a standard and compact format widely used in web design.
- It’s easier to generate random colors because you only need digits `0-9` and letters `A-F`.
- CSS natively supports hex codes, while RGB requires three separate random values.

---

## ⚙️ Why `DOMContentLoaded`?

document.addEventListener("DOMContentLoaded", ...)
to make sure the script runs only after the HTML is fully loaded.
This prevents errors when selecting elements (getElementById) that may not exist yet if the script runs too early.

⚡ Why addEventListener Instead of onclick?
onclick allows only one event handler at a time, and a later one overwrites the previous.

addEventListener lets us attach multiple event listeners to the same element.

It is the modern, recommended practice for better scalability and maintainability.

📂 Project Structure

index.html   → Main HTML file (UI structure)
style.css    → Styling and animation
script.js    → Interactivity (random colors and event handling)

▶️ How to Run
Clone or download the repository.

Open index.html in your browser.

Click the Change Color button and enjoy the magic!