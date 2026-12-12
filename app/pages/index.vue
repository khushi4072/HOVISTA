<template>
  <div>

<div class="hero"><i class="orb a"></i><i class="orb b"></i>
<div class="wrap" style="position:relative">
<div class="stage play" id="stg" ref="stg"><div class="inside"><div class="grid" aria-hidden="true"><i style="--d:0"></i><i style="--d:1"></i><i style="--d:2"></i><i style="--d:3"></i><i style="--d:1"></i><i style="--d:2"></i><i style="--d:3"></i><i style="--d:4"></i><i style="--d:2"></i><i style="--d:3"></i><i style="--d:4"></i><i style="--d:5"></i></div>
<div class="word gold" aria-label="Hovista"><span style="--i:0">H</span><span style="--i:1">O</span><span style="--i:2">V</span><span style="--i:3">I</span><span style="--i:4">S</span><span style="--i:5">T</span><span style="--i:6">A</span></div>
<div class="frames" aria-hidden="true"><i></i><b>F R A M E S</b><i></i></div>
<div class="tag" aria-hidden="true">DOORS &nbsp;•&nbsp; WINDOWS &nbsp;•&nbsp; BETTER LIVING</div></div></div>
<div class="sill" aria-hidden="true"></div>
<button class="replay" type="button" @click="replay">Replay opening</button>
<h1>Doors and windows designed for the way you live</h1>
<p>Premium frames, made to your measurements and fitted by our own team, from the first visit to the final clean-up.</p>
<div class="cta"><NuxtLink class="btn" to="/contact#quote">Book free consultation</NuxtLink><NuxtLink class="btn alt" to="/#rooms">Find by room</NuxtLink></div>
</div></div>

<div class="bigm" aria-hidden="true"><div class="m1"><span>DOORS • WINDOWS • BETTER LIVING • </span><span>DOORS • WINDOWS • BETTER LIVING • </span></div><div class="m2"><span>HOVISTA FRAMES • MADE TO MEASURE • </span><span>HOVISTA FRAMES • MADE TO MEASURE • </span></div></div><section class="day" id="day"><div class="wrap dayg"><div class="dwin"><div class="sky" :data-s="s"><i class="sk k0"></i><i class="sk k1"></i><i class="sk k2"></i><i class="stars"></i><i class="sun"></i><i class="moon"></i><i class="city"></i><div class="dframe"></div><div class="lamp"></div></div><div class="cap" aria-live="polite">{{ names[s] }}</div></div>
<div class="dtx"><div class="dp" data-s="0" :class="{ on: s === 0 }"><h2>Wake up to more light</h2><p>Large panes and slim frames bring daylight deep into the room, so every space feels bigger from the first hour.</p></div>
<div class="dp" data-s="1" :class="{ on: s === 1 }"><h2>Keep the noise outside</h2><p>Sealed double glazing softens traffic and street sound, even when the city is at its loudest.</p></div>
<div class="dp" data-s="2" :class="{ on: s === 2 }"><h2>Sleep easy at night</h2><p>Multi-point locks and reinforced frames keep every opening secure after dark.</p></div></div></div></section><section id="range" class="sand dk"><div class="wrap">
<div class="sec-h rv"><h2>The Hovista range</h2><p>Every frame is made to size, with sealed double glazing and your choice of finish.</p></div>
<div class="types rv">
<div class="type"><svg viewBox="0 0 92 76" fill="none" stroke="currentColor" stroke-width="2.5"><rect x="4" y="4" width="84" height="68"/><path d="M46 4V72M46 4L88 38 46 72M46 4L4 38 46 72"/></svg><h3>Casement windows</h3><p>Hinged panes that open fully for the best airflow.</p></div>
<div class="type"><svg viewBox="0 0 92 76" fill="none" stroke="currentColor" stroke-width="2.5"><rect x="4" y="4" width="84" height="68"/><path d="M4 72L46 4 88 72"/></svg><h3>Tilt and turn</h3><p>Tilt for safe night ventilation, or swing wide open.</p></div>
<div class="type"><svg viewBox="0 0 92 76" fill="none" stroke="currentColor" stroke-width="2.5"><rect x="4" y="4" width="84" height="68"/><rect x="16" y="16" width="60" height="44"/></svg><h3>Picture windows</h3><p>Large fixed glass for full views and daylight.</p></div>
<div class="type"><svg viewBox="0 0 92 76" fill="none" stroke="currentColor" stroke-width="2.5"><rect x="12" y="2" width="68" height="72"/><path d="M46 2V74M38 38v6M54 38v6"/></svg><h3>French doors</h3><p>Classic double doors that open a room to the outdoors.</p></div>
<div class="type"><svg viewBox="0 0 92 76" fill="none" stroke="currentColor" stroke-width="2.5"><rect x="4" y="4" width="84" height="68"/><path d="M28 4V72M46 4V72M64 4V72M28 38L12 20M64 38L80 20"/></svg><h3>Bi-fold doors</h3><p>Fold fully aside to open an entire wall.</p></div>
<div class="type"><svg viewBox="0 0 92 76" fill="none" stroke="currentColor" stroke-width="2.5"><rect x="4" y="4" width="84" height="68"/><path d="M4 22H88"/><rect x="14" y="30" width="64" height="34"/></svg><h3>Aluminium series</h3><p>Slim sightlines for wide openings in lasting colours.</p></div>
<p class="rv" style="margin-top:30px"><NuxtLink class="btn" to="/products#windows">Explore windows</NuxtLink> &nbsp;<NuxtLink class="btn alt" to="/products#doors">Explore doors</NuxtLink></p></div></div></section>

<section id="rooms"><div class="wrap">
<div class="sec-h rv"><h2>Your home. Your space. Our frames.</h2><p>Pick a room to see what we recommend for it.</p></div>
<div class="rooms rv" role="tablist" aria-label="Rooms">
<button v-for="(r, i) in rooms" :key="r.tab" role="tab" :aria-selected="i === cur ? 'true' : 'false'" @click="cur = i">{{ r.tab }}</button></div>
<div class="panel rv" role="tabpanel"><div :key="'t' + cur" class="txt fadein"><h3>{{ room.h }}</h3><p>{{ room.p }}</p><ul><li v-for="x in room.f" :key="x">{{ x }}</li></ul></div>
<div :key="'a' + cur" class="art"><svg viewBox="0 0 200 150" fill="none" stroke="#8a5f17" stroke-width="3" aria-hidden="true" v-html="room.svg"></svg></div></div>
</div></section>

<section><div class="wrap"><div class="cons rv">
<div><h2>Free online consultation</h2><p>Tell us about your home and talk to a Hovista expert before you spend anything.</p><NuxtLink class="btn" to="/contact#quote">Book now</NuxtLink></div>
<ol class="st"><li><div><h3>Send your details</h3><span>Fill the short form below.</span></div></li><li><div><h3>Pick a time</h3><span>We call or message you on WhatsApp.</span></div></li><li><div><h3>Meet our expert</h3><span>Site visit, measurement and a clear quote within 24 hours.</span></div></li></ol>
</div></div></section>

<section id="why" class="sand"><div class="wrap">
<div class="sec-h rv"><h2>Why homes choose Hovista</h2></div>
<div class="why rv">
<div><h3>Made to measure</h3><p>Every opening is measured on site, so nothing is forced to fit.</p></div>
<div><h3>Weather ready</h3><p>Rain and dust seals built for Indian summers and monsoons.</p></div>
<div><h3>Premium finishes</h3><p>Hardware and frame colours chosen to match your interiors.</p></div>
<div><h3>Own installers</h3><p>The same team measures, fits and cleans up.</p></div>
</div></div></section>
<section class="fin"><div class="wrap rv"><h2>Let's open up <span class="gold">your home</span></h2><p>Book a free consultation. We will visit, measure and send a clear quote within 24 hours.</p><NuxtLink class="btn" to="/contact#quote">Get free quote</NuxtLink></div></section>
  </div>
</template>

<script setup lang="ts">
useHead({ title: 'Hovista Frames – Doors, Windows, Better Living' })
useReveal()

const rooms = [
  { tab: 'Living room', h: 'Let in light and views', p: 'Large glass keeps the room bright without losing comfort.', f: ['Picture windows for full views', 'French or bi-fold doors to the garden', 'Sealed glazing to cut street noise'], svg: '<rect x="10" y="10" width="180" height="130" rx="4"/><rect x="26" y="26" width="148" height="98"/>' },
  { tab: 'Bedroom', h: 'Quiet nights, fresh mornings', p: 'Frames that block noise and ventilate safely.', f: ['Tilt and turn for night ventilation', 'Double glazing for sound reduction', 'Multi-point locks for peace of mind'], svg: '<path d="M10 140V50L100 12l90 38v90Z"/><rect x="60" y="70" width="80" height="70"/>' },
  { tab: 'Kitchen', h: 'Air that clears the cooking', p: 'Easy-clean frames that open wide.', f: ['Casement windows for strong airflow', 'Smooth, wipe-clean finishes', 'Durable hardware for daily use'], svg: '<rect x="20" y="20" width="160" height="110"/><path d="M100 20V130M20 75H180"/>' },
  { tab: 'Bathroom', h: 'Privacy with ventilation', p: 'Small openings that stay dry and private.', f: ['Tilt-open frames for steady airflow', 'Frosted glass options', 'Moisture-resistant seals'], svg: '<rect x="55" y="12" width="90" height="126" rx="45"/><path d="M55 75H145"/>' },
  { tab: 'Balcony', h: 'Open the whole wall', p: 'Wide, weatherproof openings to the outside.', f: ['Bi-fold doors for a full opening', 'Rain and dust seals', 'Strong frames for high floors'], svg: '<rect x="10" y="20" width="180" height="110"/><path d="M55 20V130M100 20V130M145 20V130"/>' },
  { tab: 'Home office', h: 'Focus without distraction', p: 'Daylight and quiet for long working days.', f: ['Picture windows for natural light', 'Sound-reducing glazing', 'Low-glare glass options'], svg: '<rect x="20" y="25" width="160" height="90" rx="4"/><path d="M70 135H130M100 115V135"/>' }
]
const cur = ref(0)
const room = computed(() => rooms[cur.value] ?? rooms[0]!)

// day scene
const s = ref(0)
const names = ['Morning', 'Midday', 'Night']

// hero
const stg = ref<HTMLElement | null>(null)
function replay() {
  const el = stg.value
  if (!el) return
  el.classList.remove('play')
  void el.offsetWidth
  el.classList.add('play')
}

let timer: ReturnType<typeof setInterval> | null = null
let dio: IntersectionObserver | null = null

onMounted(() => {
  const el = stg.value!
  const gr = el.querySelector('.grid') as HTMLElement
  let last = 0
  const gl = (x: number, y: number) => { gr.style.setProperty('--mx', x + '%'); gr.style.setProperty('--my', y + '%') }
  el.addEventListener('pointermove', (e: PointerEvent) => {
    const r = el.getBoundingClientRect()
    last = Date.now()
    gl((e.clientX - r.left) / r.width * 100, (e.clientY - r.top) / r.height * 100)
  })
  timer = setInterval(() => {
    if (Date.now() - last > 2500) {
      const a = Date.now() / 1800
      gl(50 + 38 * Math.sin(a), 50 + 30 * Math.cos(a * 0.8))
    }
  }, 60)

  document.querySelectorAll<HTMLElement>('.type').forEach((c) => {
    c.addEventListener('pointermove', (e: PointerEvent) => {
      const r = c.getBoundingClientRect()
      c.style.setProperty('--x', e.clientX - r.left + 'px')
      c.style.setProperty('--y', e.clientY - r.top + 'px')
    })
  })

  dio = new IntersectionObserver((es) => {
    es.forEach((x) => {
      if (x.isIntersecting) s.value = Number((x.target as HTMLElement).dataset.s)
    })
  }, { rootMargin: '-42% 0px -42% 0px' })
  document.querySelectorAll('.dp').forEach((d) => dio!.observe(d))
})

onBeforeUnmount(() => {
  if (timer) clearInterval(timer)
  dio?.disconnect()
})
</script>
