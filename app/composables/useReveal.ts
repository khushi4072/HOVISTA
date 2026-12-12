export function useReveal() {
    let io: IntersectionObserver | null = null
    onMounted(() => {
        io = new IntersectionObserver((es) => {
            es.forEach((x) => {
                if (x.isIntersecting) {
                    x.target.classList.add('in')
                    io?.unobserve(x.target)
                }
            })
        }, { threshold: 0.12 })
        document.querySelectorAll('.rv,.sp').forEach((el) => io!.observe(el))
    })
    onBeforeUnmount(() => io?.disconnect())
}
