<template>
  <div>
<header><div class="wrap nav">
<NuxtLink class="brand gold" to="/">HOVISTA<small>FRAMES</small></NuxtLink>
<nav aria-label="Main"><ul><li><NuxtLink to="/">Home</NuxtLink></li><li><NuxtLink to="/products">Products</NuxtLink></li><li><NuxtLink to="/about">About</NuxtLink></li><li><NuxtLink to="/contact">Contact</NuxtLink></li></ul></nav>
<NuxtLink class="btn" to="/contact#quote">Get quote</NuxtLink>
</div></header>
<main id="top"><slot /></main>
<footer><div class="wrap">
<div><strong class="gold" style="font:700 24px 'Cormorant Garamond',serif;letter-spacing:.1em">HOVISTA FRAMES</strong><br>Doors • Windows • Better Living</div>
<div>Call <a href="tel:+910000000000">+91 00000 00000</a><br><a href="mailto:hello@hovista.example">hello@hovista.example</a></div>
<div>© 2026 Hovista Frames. All rights reserved.</div>
</div></footer>
  </div>
</template>
