<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Contact</title>
  <link rel="stylesheet" href="assets/css/style.css">
</head>
<body>
  <main class="contact-container">
    <h1>Contact Us</h1>
    <form id="contact-form">
      <label>Name
        <input name="name" type="text" required>
      </label>
      <label>Email
        <input name="email" type="email" required>
      </label>
      <label>Message
        <textarea name="message" required></textarea>
      </label>
      <small data-contact-message></small>
      <button type="submit">Send Message</button>
    </form>

    <h2>Subscribe</h2>
    <form id="subscribe-form">
      <input name="email" type="email" placeholder="you@example.com" required>
      <small data-subscribe-message></small>
      <button type="submit">Subscribe</button>
    </form>
  </main>

  <script src="script.js"></script>
</body>
</html>

<form id="contactForm">
  <input type="text" id="name" placeholder="Name" required>
  <input type="email" id="email" placeholder="Email" required>
  <textarea id="message" placeholder="Message" required></textarea>
  <button type="submit" id="sendBtn">Send Message</button>
</form>

<p id="statusMessage"></p>

<script src="script.js"></script>
</body>
</html>
