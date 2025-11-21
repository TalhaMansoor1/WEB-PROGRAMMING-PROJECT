<?php
  $products = [
    "stellar-headset" => "Stellar Headset X9",
    "ion-smartwatch" => "Ion Smartwatch Vortex",
    "neo-drone" => "Neo Drone Eclipse",
  ];

  $itemKey = $_GET["item"] ?? "stellar-headset";
  if (!array_key_exists($itemKey, $products)) {
    $itemKey = "stellar-headset";
  }

  $productName = $products[$itemKey];
  $submitted = $_SERVER["REQUEST_METHOD"] === "POST";
?>
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Checkout · <?php echo htmlspecialchars($productName); ?></title>
    <style>
      body {
        font-family: "Poppins", "Segoe UI", sans-serif;
        background: #040b18;
        color: #eef2ff;
        margin: 0;
      }

      main {
        min-height: 100vh;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 2rem 1rem;
      }

      .card {
        width: min(500px, 100%);
        background: rgba(9, 15, 35, 0.9);
        border: 1px solid rgba(115, 186, 255, 0.4);
        border-radius: 1.2rem;
        padding: 2rem;
        box-shadow: 0 35px 70px rgba(2, 5, 12, 0.6);
      }

      label {
        display: block;
        margin-top: 1rem;
        font-size: 0.9rem;
        letter-spacing: 0.05em;
      }

      input {
        width: 100%;
        padding: 0.75rem 0.9rem;
        border-radius: 0.7rem;
        border: 1px solid rgba(255, 255, 255, 0.2);
        background: rgba(2, 4, 12, 0.7);
        color: inherit;
        margin-top: 0.4rem;
      }

      button {
        margin-top: 1.5rem;
        width: 100%;
        padding: 0.95rem;
        border-radius: 999px;
        border: none;
        background: linear-gradient(120deg, #58f9ff, #d57bff);
        color: #030812;
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 0.15em;
        cursor: pointer;
      }

      .success {
        text-align: center;
      }

      .success h2 {
        margin-bottom: 0.8rem;
        letter-spacing: 0.1em;
      }

      .success p {
        color: #a3b8ff;
      }

      a {
        color: #58f9ff;
      }
    </style>
  </head>
  <body>
    <main>
      <div class="card">
        <?php if ($submitted): ?>
          <div class="success">
            <h2>Thank you for your purchase!</h2>
            <p>Your simulated payment for <strong><?php echo htmlspecialchars($productName); ?></strong> has been received.</p>
            <p>No real card was charged—this is a practice checkout. You can safely close this page or <a href="/Applications/XAMPP/xamppfiles/htdocs/mywebsite/index.php">return to the store</a>.</p>
          </div>
        <?php else: ?>
          <h2>Checkout · <?php echo htmlspecialchars($productName); ?></h2>
          <p style="color:#91a7ff;">Enter any random numbers to experience the flow. This form does not collect or process real payments.</p>
          <form method="post">
            <label for="card-name">Card holder name</label>
            <input id="card-name" type="text" name="card_name" placeholder="Alex Nova" required />

            <label for="card-number">Card number</label>
            <input id="card-number" type="text" name="card_number" placeholder="1234 5678 9000" required />

            <label for="exp">Expiry date</label>
            <input id="exp" type="text" name="exp" placeholder="08/30" required />

            <label for="cvv">CVV</label>
            <input id="cvv" type="text" name="cvv" placeholder="123" required />

            <button type="submit">Submit payment</button>
          </form>
        <?php endif; ?>
      </div>
    </main>
  </body>
</html>

