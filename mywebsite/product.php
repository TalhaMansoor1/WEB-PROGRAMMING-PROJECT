<?php
  $products = [
    "stellar-headset" => [
      "name" => "Stellar Headset X9",
      "tagline" => "Noise-nullifying quantum audio",
      "price" => "$229",
      "desc" => "Adaptive ear-cups, pulse-react mic, and neon-lit comfort for all-night missions.",
      "specs" => ["Noise shield cores", "32-hour battery life", "Magnetic charging stand"],
    ],
    "ion-smartwatch" => [
      "name" => "Ion Smartwatch Vortex",
      "tagline" => "Holographic wrist intelligence",
      "price" => "$189",
      "desc" => "Track vitals, control music, and project mini widgets with a swipe of light.",
      "specs" => ["Holo-glass display", "Water resistant", "Sleep + focus tracking"],
    ],
    "neo-drone" => [
      "name" => "Neo Drone Eclipse",
      "tagline" => "Cinematic flight path memories",
      "price" => "$349",
      "desc" => "Obstacle-aware navigation, 4K capture, and a glowing chassis to light the skyline.",
      "specs" => ["4K ultra camera", "Autonomous return", "Soft landing gear"],
    ],
  ];

  $itemKey = $_GET["item"] ?? "stellar-headset";
  if (!array_key_exists($itemKey, $products)) {
    $itemKey = "stellar-headset";
  }
  $product = $products[$itemKey];
?>
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title><?php echo htmlspecialchars($product["name"]); ?> · PulseTech</title>
    <style>
      body {
        font-family: "Orbitron", "Poppins", "Segoe UI", sans-serif;
        background: radial-gradient(circle at top, #1c275c, #05060f);
        color: #f4f6ff;
        margin: 0;
      }

      header,
      main {
        max-width: 960px;
        margin: auto;
        padding: 2rem 1.5rem;
      }

      header a {
        text-decoration: none;
        color: #9edbff;
        letter-spacing: 0.15em;
        text-transform: uppercase;
      }

      .panel {
        background: rgba(10, 15, 35, 0.85);
        border: 1px solid rgba(148, 195, 255, 0.3);
        border-radius: 1.4rem;
        padding: 2rem;
        box-shadow: 0 30px 70px rgba(2, 4, 10, 0.5);
      }

      h1 {
        letter-spacing: 0.08em;
        text-transform: uppercase;
      }

      ul {
        padding-left: 1.2rem;
        margin-top: 0.5rem;
        line-height: 1.8;
      }

      .price {
        color: #58f9ff;
        font-size: 1.5rem;
        letter-spacing: 0.2em;
      }

      .actions {
        margin-top: 2rem;
        display: flex;
        gap: 1rem;
        flex-wrap: wrap;
      }

      .btn {
        border-radius: 999px;
        border: 1px solid rgba(255, 255, 255, 0.25);
        padding: 0.85rem 1.6rem;
        text-transform: uppercase;
        letter-spacing: 0.12em;
        background: transparent;
        color: inherit;
        cursor: pointer;
      }

      .btn-primary {
        border: none;
        background: linear-gradient(120deg, #58f9ff, #d57bff);
        color: #031125;
      }
    </style>
  </head>
  <body>
    <header>
      <a href="/Applications/XAMPP/xamppfiles/htdocs/mywebsite/index.php">&larr; Back to catalog</a>
    </header>
    <main>
      <article class="panel">
        <h1><?php echo htmlspecialchars($product["name"]); ?></h1>
        <p><?php echo htmlspecialchars($product["tagline"]); ?></p>
        <p><?php echo htmlspecialchars($product["desc"]); ?></p>
        <p class="price"><?php echo htmlspecialchars($product["price"]); ?></p>

        <h3>Key specs</h3>
        <ul>
          <?php foreach ($product["specs"] as $spec): ?>
            <li><?php echo htmlspecialchars($spec); ?></li>
          <?php endforeach; ?>
        </ul>

        <div class="actions">
          <button class="btn btn-primary" onclick="location.href='checkout.php?item=<?php echo urlencode($itemKey); ?>'">
            Buy now
          </button>
          <button class="btn" onclick="location.href='/Applications/XAMPP/xamppfiles/htdocs/mywebsite/about.php'">About us</button>
        </div>
      </article>
    </main>
  </body>
</html>

