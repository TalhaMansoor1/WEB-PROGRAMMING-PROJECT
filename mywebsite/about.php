<?php
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>About Gamerz</title>
    <link rel="stylesheet" href="assets/css/style.css">
    <style>
      body { font-family: "Poppins", "Segoe UI", sans-serif; margin:0; background:#081026; color:#f5f7ff; padding:2rem; }
      .card { max-width:980px; margin:0 auto; background:rgba(4,8,18,0.9); border-radius:12px; padding:28px; box-shadow:0 30px 70px rgba(0,0,0,0.6); }
      h1{ margin:0 0 0.5rem; text-transform:uppercase; letter-spacing:0.08em; }
      p{ color:#c1cffb; line-height:1.6; }
      a{ color:#58f9ff; text-decoration:none; }
      .actions{ margin-top:18px; display:flex; gap:10px; flex-wrap:wrap; }
      .btn{ padding:10px 18px; border-radius:999px; background:linear-gradient(90deg,#2d8cff22,#8a5bff22); border:1px solid rgba(255,255,255,0.06); color:#eaf4ff; cursor:pointer; }
    </style>
  </head>
  <body>
    <main class="card" role="main" aria-labelledby="about-title">
      <h1 id="about-title">About Gamerz</h1>

      <p>
        Gamerz is a demo storefront showcasing a clean, responsive UI for product listings and contact flow.
        Run this locally with XAMPP to test contact and subscription storage.
      </p>

      <p>
        Use the Contact page to send messages — messages are stored on the server and viewable in the admin area.
      </p>

      <p>
        Want to get in touch? Use our <a href="contact.html">Contact page</a>.
      </p>

      <div class="actions">
        <button class="btn" onclick="location.href='index.html'">Back to Home</button>
        <button class="btn" onclick="location.href='contact.html'">Contact Page</button>
      </div>
    </main>
  </body>
</html>