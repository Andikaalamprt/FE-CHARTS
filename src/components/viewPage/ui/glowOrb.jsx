export default function GlowOrb({ className }) {
  return (
    <div
      className={`absolute rounded-full blur-3xl opacity-20 pointer-events-none overflow-hidden ${className}`}
    />
  )
}