interface ContactInfoProps {
  icon: React.ReactNode
  title: string
  children: React.ReactNode
}

export default function ContactInfo({
  icon,
  title,
  children,
}: ContactInfoProps) {
  return (
    <div className="flex items-start">
      <div className="w-10 h-10 bg-[var(--primary)]/10 rounded-full flex items-center justify-center mr-4">
        {icon}
      </div>
      <div>
        <div className="text-gray-400 mb-1">{title}</div>
        {children}
      </div>
    </div>
  )
}
