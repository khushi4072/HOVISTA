<template>
  <div>

<div class="abh"><div class="ghost" aria-hidden="true">HOVISTA FRAMES HOVISTA FRAMES</div><div class="wrap"><h1 class="sp"><span class="w" style="--k:0">We</span> <span class="w" style="--k:1">don't</span> <span class="w" style="--k:2">sell</span> <span class="w" style="--k:3">frames.</span> <span class="w" style="--k:4">We</span> <span class="w" style="--k:5">sell</span> <span class="w" style="--k:6">better</span> <span class="w" style="--k:7">mornings.</span> </h1><p class="rv">Hovista Frames designs, makes and fits doors and windows for homes that deserve better light, quiet and security.</p></div></div>
<section class="sand"><div class="wrap"><p class="mani rv">Every home has a view worth keeping. Our job is to frame it well, seal out what you don't want, and fit it so cleanly that you forget we were there.</p></div></section>
<section><div class="wrap"><div class="sec-h rv"><h2>What we stand for</h2></div><div class="pil rv">
<div><svg viewBox="0 0 60 60" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M8 52V24L30 8l22 16v28Z"/><path d="M22 52V32h16v20"/></svg><h3>Design</h3><p>We start with your room, your light and your style.</p></div>
<div><svg viewBox="0 0 60 60" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="8" y="8" width="44" height="44"/><path d="M30 8v44M8 30h44"/></svg><h3>Craft</h3><p>Every frame is made to your exact measurements.</p></div>
<div><svg viewBox="0 0 60 60" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M10 50L30 10l20 40Z"/><path d="M20 38h20"/></svg><h3>Fit</h3><p>Our own installers fit, test and clean up.</p></div>
<div><svg viewBox="0 0 60 60" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="30" cy="30" r="21"/><path d="M20 31l7 7 14-15"/></svg><h3>Care</h3><p>A written warranty and a team that picks up the phone.</p></div>
</div></div></section>
<section class="sand"><div class="wrap"><div class="sec-h rv"><h2>How a Hovista project runs</h2></div>
<ol ref="tl" class="tl"><li class="rv"><h3>Site visit</h3><p>A free visit. We measure every opening and listen to what you need.</p></li><li class="rv"><h3>Quote</h3><p>A clear, itemised price with finish and glass options, within 24 hours.</p></li><li class="rv"><h3>Crafting</h3><p>Your frames are built to your size and finish.</p></li><li class="rv"><h3>Fitting</h3><p>Installed, tested and cleaned up, on the date we promised.</p></li></ol></div></section>
<section class="fin"><div class="wrap rv"><h2>Let's frame <span class="gold">your view</span></h2><p>Tell us about your home and we will take it from there.</p><NuxtLink class="btn" to="/contact#quote">Get free quote</NuxtLink></div></section>

  </div>
</template>

<script setup lang="ts">
useHead({ title: 'About – Hovista Frames' })
useReveal()

const tl = ref<HTMLElement | null>(null)
function tp() {
  const el = tl.value
  if (!el) return
  const r = el.getBoundingClientRect()
  const p = (window.innerHeight * 0.6 - r.top) / r.height
  el.style.setProperty('--p', String(Math.max(0, Math.min(1, p))))
}
onMounted(() => { window.addEventListener('scroll', tp, { passive: true }); tp() })
onBeforeUnmount(() => window.removeEventListener('scroll', tp))
</script>
