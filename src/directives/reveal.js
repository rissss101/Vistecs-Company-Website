// v-reveal  -> fades/slides an element in when it scrolls into view.
//
//   v-reveal            (slides up)
//   v-reveal.left       (up | down | left | right | zoom)
//   v-reveal.up="150"   (delay in milliseconds)
//
// The animation itself lives in assets/main.css ([data-reveal] rules).

const DIRECTIONS = ['up', 'down', 'left', 'right', 'zoom']

export default {
  beforeMount(el, binding) {
    const direction = DIRECTIONS.find((d) => binding.modifiers[d]) ?? 'up'
    const delay = Number(binding.value) || 0

    el.dataset.reveal = direction
    el.style.setProperty('--reveal-delay', `${delay}ms`)
  },

  mounted(el) {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion || !('IntersectionObserver' in window)) {
      el.dataset.revealed = ''
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.dataset.revealed = ''
          observer.disconnect()
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' },
    )
    observer.observe(el)
    el._revealObserver = observer
  },

  unmounted(el) {
    el._revealObserver?.disconnect()
  },
}
