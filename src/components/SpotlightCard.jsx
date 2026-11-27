// Card with a soft light that follows the mouse (uses CSS variables --mx / --my).
export default function SpotlightCard({ as: Tag = 'div', className = '', children, ...rest }) {
  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`)
  }

  return (
    <Tag className={`spotlight ${className}`} onPointerMove={handleMove} {...rest}>
      {children}
    </Tag>
  )
}
