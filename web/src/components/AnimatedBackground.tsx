import { useEffect, useRef } from 'react'

const AnimatedBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = window.innerWidth
    let height = window.innerHeight
    let animationId: number

    // Stars
    const stars: {
      x: number
      y: number
      radius: number
      alpha: number
      twinkleSpeed: number
    }[] = []
    const starCount = 200

    // Paws (floating)
    const paws: {
      x: number
      y: number
      size: number
      speed: number
      angle: number
    }[] = []
    const pawCount = 15

    const init = () => {
      for (let i = 0; i < starCount; i++) {
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          radius: Math.random() * 2 + 1,
          alpha: Math.random() * 0.8 + 0.2,
          twinkleSpeed: Math.random() * 0.02 + 0.005,
        })
      }
      for (let i = 0; i < pawCount; i++) {
        paws.push({
          x: Math.random() * width,
          y: Math.random() * height,
          size: Math.random() * 20 + 10,
          speed: Math.random() * 0.3 + 0.1,
          angle: Math.random() * Math.PI * 2,
        })
      }
    }

    const drawMoon = () => {
      const moonX = width * 0.8
      const moonY = height * 0.15
      const moonRadius = 50
      // Glow
      ctx.shadowBlur = 30
      ctx.shadowColor = 'rgba(255, 255, 200, 0.8)'
      ctx.beginPath()
      ctx.arc(moonX, moonY, moonRadius, 0, Math.PI * 2)
      ctx.fillStyle = '#FFF9C4'
      ctx.fill()
      ctx.shadowBlur = 0
      // Craters
      ctx.fillStyle = '#E6E0B3'
      ctx.beginPath()
      ctx.arc(moonX - 15, moonY - 10, 8, 0, Math.PI * 2)
      ctx.fill()
      ctx.beginPath()
      ctx.arc(moonX + 10, moonY + 5, 6, 0, Math.PI * 2)
      ctx.fill()
      ctx.beginPath()
      ctx.arc(moonX - 5, moonY + 15, 5, 0, Math.PI * 2)
      ctx.fill()
    }

    const drawPaw = (x: number, y: number, size: number) => {
      ctx.save()
      ctx.translate(x, y)
      ctx.rotate(Math.sin(Date.now() * 0.001 + x) * 0.2)
      ctx.beginPath()
      // Main pad
      ctx.ellipse(0, 0, size * 0.6, size * 0.5, 0, 0, Math.PI * 2)
      ctx.fillStyle = 'rgba(255, 200, 150, 0.3)'
      ctx.fill()
      // Toes
      const toePos = [
        [-size * 0.4, -size * 0.3],
        [0, -size * 0.45],
        [size * 0.4, -size * 0.3],
      ]
      toePos.forEach(([dx, dy]) => {
        ctx.beginPath()
        ctx.ellipse(dx, dy, size * 0.2, size * 0.25, 0, 0, Math.PI * 2)
        ctx.fill()
      })
      ctx.restore()
    }

    let time = 0
    const animate = () => {
      if (!ctx || !canvas) return
      ctx.clearRect(0, 0, width, height)

      // Deep night sky gradient
      const grad = ctx.createLinearGradient(0, 0, 0, height)
      grad.addColorStop(0, '#0B0F2A')
      grad.addColorStop(0.5, '#1A1F3F')
      grad.addColorStop(1, '#2D1B36')
      ctx.fillStyle = grad
      ctx.fillRect(0, 0, width, height)

      // Draw stars with twinkle
      stars.forEach((star) => {
        const twinkle = Math.sin(time * star.twinkleSpeed) * 0.3 + 0.7
        ctx.beginPath()
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255, 255, 200, ${star.alpha * twinkle})`
        ctx.fill()
      })

      drawMoon()

      // Floating paws
      paws.forEach((paw) => {
        paw.y += paw.speed * 0.3
        paw.x += Math.sin(time * 0.5 + paw.angle) * 0.2
        if (paw.y > height + 50) paw.y = -50
        if (paw.x > width + 50) paw.x = -50
        drawPaw(paw.x, paw.y, paw.size)
      })

      time += 0.05
      animationId = requestAnimationFrame(animate)
    }

    const handleResize = () => {
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width
      canvas.height = height
      // regenerate positions
      stars.length = 0
      paws.length = 0
      init()
    }

    handleResize()
    window.addEventListener('resize', handleResize)
    init()
    animate()

    return () => {
      window.removeEventListener('resize', handleResize)
      cancelAnimationFrame(animationId)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 -z-10 block h-full w-full"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
      }}
    />
  )
}

export default AnimatedBackground
