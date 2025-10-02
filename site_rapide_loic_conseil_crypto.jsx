<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Loïc — Conseil Crypto</title>
  <link href="https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css" rel="stylesheet">
</head>
<body class="min-h-screen bg-gray-50 text-gray-900 antialiased">
  <!-- Header -->
  <header class="bg-white shadow-sm">
    <div class="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
      <div class="flex items-center gap-4">
        <div class="w-10 h-10 rounded-lg bg-gradient-to-br from-indigo-600 to-sky-400 flex items-center justify-center text-white font-bold">L</div>
        <div>
          <h1 class="text-lg font-semibold">Loïc — Conseil Crypto</h1>
          <p class="text-xs text-gray-500">Sécurité · Gestion · Web3 expliqué</p>
        </div>
      </div>
      <nav class="hidden md:flex gap-6 text-sm">
        <a href="#services" class="hover:underline">Services</a>
        <a href="#about" class="hover:underline">À propos</a>
        <a href="#contact" class="hover:underline">Contact</a>
        <a href="#lead" class="px-3 py-1.5 bg-indigo-600 text-white rounded-md">Télécharger le guide</a>
      </nav>
    </div>
  </header>

  <!-- Hero -->
  <main class="max-w-6xl mx-auto px-6 py-16">
    <section class="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
      <div>
        <h2 class="text-4xl font-extrabold leading-tight">Conseil crypto clair pour particuliers & petites structures</h2>
        <p class="mt-4 text-gray-600">Je t'aide à ouvrir un wallet, sécuriser tes actifs, construire une épargne crypto et comprendre le Web3 — sans jargon inutile.</p>
        <div class="mt-6 flex gap-4">
          <a href="#lead" class="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-md">Télécharger le guide</a>
          <a href="#contact" class="inline-flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-md">Réserver un audit (15 min)</a>
        </div>
        <div class="mt-6 text-sm text-gray-500">
          <strong>Prix indicatif</strong> — pack débutant à partir de 49€ · suivi mensuel disponible.
        </div>
      </div>
      <div class="bg-white rounded-2xl shadow-lg p-6">
        <h3 class="font-semibold text-lg">Audit rapide (15 min)</h3>
        <p class="mt-2 text-sm text-gray-600">Je regarde votre configuration (wallets, exchanges, sécurité) et je vous donne 3 actions prioritaires.</p>
        <ul class="mt-4 space-y-2 text-sm">
          <li>✅ Sécurité & backup</li>
          <li>✅ Stratégie d'épargne simple (DCA, stablecoins)</li>
          <li>✅ Plan d'action concret</li>
        </ul>
        <a href="#contact" class="mt-6 inline-block px-4 py-2 bg-sky-500 text-white rounded-md">Réserver un créneau</a>
      </div>
    </section>

    <!-- Services -->
    <section id="services" class="mt-16">
      <h3 class="text-2xl font-semibold">Services</h3>
      <div class="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div class="bg-white rounded-xl p-6 shadow-sm">
          <h4 class="font-semibold">Ouverture & sécurité</h4>
          <p class="mt-2 text-sm text-gray-600">Installer un wallet, sauvegarder la seed phrase, éviter les scams.</p>
        </div>
        <div class="bg-white rounded-xl p-6 shadow-sm">
          <h4 class="font-semibold">Épargne crypto</h4>
          <p class="mt-2 text-sm text-gray-600">Plans DCA, staking simple, stablecoins pour la réserve de valeur.</p>
        </div>
        <div class="bg-white rounded-xl p-6 shadow-sm">
          <h4 class="font-semibold">Formation & Web3</h4>
          <p class="mt-2 text-sm text-gray-600">Sessions pédagogiques : NFTs, DAO, DeFi expliqués pour débutants.</p>
        </div>
      </div>
    </section>

    <!-- Lead magnet -->
    <section id="lead" class="mt-16 bg-gradient-to-r from-indigo-50 to-sky-50 rounded-xl p-6">
      <div class="md:flex md:items-center md:justify-between">
        <div>
          <h4 class="text-xl font-semibold">Guide gratuit : Ouvrir son premier wallet en 15 minutes</h4>
          <p class="mt-2 text-gray-600 text-sm">Checklist pas-à-pas + erreurs à éviter. Format PDF prêt à télécharger.</p>
        </div>
        <div class="mt-4 md:mt-0">
          <a href="/lead-magnet.pdf" class="px-4 py-2 bg-indigo-600 text-white rounded-md">Télécharger le PDF</a>
        </div>
      </div>
    </section>

    <!-- About -->
    <section id="about" class="mt-16 grid md:grid-cols-3 gap-6 items-center">
      <div class="md:col-span-2">
        <h3 class="text-2xl font-semibold">À propos</h3>
        <p class="mt-4 text-gray-600">Trader de cryptos, traducteur produit chez Bitget — je combine compréhension marché et pédagogie produit pour rendre la crypto accessible. Mon approche : simple, concrète, sécurisée.</p>
        <ul class="mt-4 text-sm text-gray-600 space-y-2">
          <li>• Analyse de marché & gestion d'actifs</li>
          <li>• Expérience produit chez Bitget (vulgarisation et documentation)</li>
          <li>• Audits sécurité & formation</li>
        </ul>
      </div>
      <div class="bg-white rounded-xl p-4 shadow-sm">
        <h5 class="font-semibold">Contact rapide</h5>
        <p class="text-sm text-gray-600 mt-2">Email : <a href="mailto:contact@votreadresse.com" class="underline">contact@votreadresse.com</a></p>
        <p class="text-sm text-gray-600 mt-1">Disponible pour consultations en français et anglais.</p>
      </div>
    </section>

    <!-- Testimonials -->
    <section class="mt-16">
      <h3 class="text-2xl font-semibold">Témoignages</h3>
      <div class="mt-6 grid md:grid-cols-3 gap-6">
        <div class="bg-white rounded-xl p-4 shadow-sm">
          <p class="text-sm text-gray-700">“Très clair, j'ai sécurisé mes comptes en une heure.”</p>
          <div class="mt-3 text-xs text-gray-500">— Camille</div>
        </div>
        <div class="bg-white rounded-xl p-4 shadow-sm">
          <p class="text-sm text-gray-700">“Loïc m'a aidé à mettre en place un DCA simple et efficace.”</p>
          <div class="mt-3 text-xs text-gray-500">— Julien</div>
        </div>
        <div class="bg-white rounded-xl p-4 shadow-sm">
          <p class="text-sm text-gray-700">“Formation accessible même sans background technique.”</p>
          <div class="mt-3 text-xs text-gray-500">— Ana</div>
        </div>
      </div>
    </section>

    <!-- Contact -->
    <section id="contact" class="mt-16">
      <h3 class="text-2xl font-semibold">Contact</h3>
      <p class="mt-2 text-gray-600">Remplissez le formulaire et je vous réponds sous 48h (jours ouvrés).</p>
      <form action="https://formspree.io/f/your-id" method="POST" class="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4 bg-white p-6 rounded-lg shadow-sm">
        <div>
          <label class="block text-sm font-medium">Nom</label>
          <input name="name" required class="mt-1 block w-full rounded-md border-gray-200 shadow-sm p-2" />
        </div>
        <div>
          <label class="block text-sm font-medium">Email</label>
          <input name="email" type="email" required class="mt-1 block w-full rounded-md border-gray-200 shadow-sm p-2" />
        </div>
        <div class="md:col-span-2">
          <label class="block text-sm font-medium">Message</label>
          <textarea name="message" rows="5" required class="mt-1 block w-full rounded-md border-gray-200 shadow-sm p-2"></textarea>
        </div>
        <div class="md:col-span-2 text-right">
          <button type="submit" class="px-4 py-2 bg-indigo-600 text-white rounded-md">Envoyer</button>
        </div>
      </form>
    </section>
  </main>

  <footer class="bg-white border-t">
    <div class="max-w-6xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
      <div class="text-sm text-gray-600">© 2025 Loïc — Conseil Crypto. Tous droits réservés.</div>
      <div class="flex gap-4">
        <a href="#" aria-label="Twitter" class="text-sm">Twitter</a>
        <a href="#" aria-label="LinkedIn" class="text-sm">LinkedIn</a>
        <a href="#" aria-label="YouTube" class="text-sm">YouTube</a>
      </div>
    </div>
  </footer>
</body>
</html>
