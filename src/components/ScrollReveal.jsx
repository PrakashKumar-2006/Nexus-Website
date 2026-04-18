import { useEffect, useRef, useState } from 'react'

export function ScrollReveal({ children, className = '', delay = 0, as = 'div', id, ...rest }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  const Element = as

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting) {
          setVisible(true)
          obs.disconnect()
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <Element
      ref={ref}
      id={id}
      className={`${className} reveal-base ${visible ? 'reveal-visible' : ''}`}
      style={{ transitionDelay: visible ? `${delay}ms` : '0ms' }}
      {...rest}
    >
      {children}
    </Element>
  )
}
