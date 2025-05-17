interface ServiceCardProps {
  icon: React.ReactNode
  title: string
  description: string
}

export default function ServiceCard({
  icon,
  title,
  description,
}: ServiceCardProps) {
  return (
    <div className="card group">
      <div className="w-16 h-16 bg-[var(--primary)]/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-[var(--primary)]/20 transition-colors">
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-3">{title}</h3>
      <p className="text-gray-300">{description}</p>
    </div>
  )
}
