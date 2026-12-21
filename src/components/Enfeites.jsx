// Elementos gráficos da identidade: estrela de 4 pontas e estrela-explosão.

export function Estrela({ tamanho = 16, cor = '#E7BFD3', className }) {
  return (
    <svg aria-hidden="true" width={tamanho} height={tamanho} viewBox="0 0 24 24" className={className}>
      <path d="M12 0C13 8 16 11 24 12C16 13 13 16 12 24C11 16 8 13 0 12C8 11 11 8 12 0Z" fill={cor} />
    </svg>
  )
}

const pontos = Array.from({ length: 24 }, (_, i) => {
  const r = i % 2 === 0 ? 50 : 32
  const a = (Math.PI / 12) * i - Math.PI / 2
  return `${(50 + r * Math.cos(a)).toFixed(1)},${(50 + r * Math.sin(a)).toFixed(1)}`
}).join(' ')

export function Explosao({ tamanho = 92, cor = '#B9CBD8', className }) {
  return (
    <svg aria-hidden="true" width={tamanho} height={tamanho} viewBox="0 0 100 100" className={className}>
      <polygon points={pontos} fill={cor} />
    </svg>
  )
}

export function Externo() {
  return <span aria-hidden="true">↗</span>
}
