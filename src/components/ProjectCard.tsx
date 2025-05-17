interface ProjectCardProps {
  title: string
  description: string
  technologies: string[]
}

export default function ProjectCard({
  title,
  description,
  technologies,
}: ProjectCardProps) {
  return (
    <div className="bg-[var(--card-background)] rounded-lg overflow-hidden group">
      <div className="h-48 bg-gray-700 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--primary)]/30 to-[#9900ff]/30 opacity-50"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-xl font-bold">{title}</div>
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold mb-2">{title}</h3>
        <p className="text-gray-300 mb-4">{description}</p>
        <div className="flex flex-wrap gap-2 mb-4">
          {technologies.map((tech, index) => (
            <span
              key={index}
              className="text-xs bg-[var(--primary)]/20 text-[var(--primary)] px-2 py-1 rounded"
            >
              {tech}
            </span>
          ))}
        </div>
        <a
          href="#"
          className="text-[var(--primary)] hover:underline font-medium inline-flex items-center"
        >
          Ver detalhes
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-4 w-4 ml-1"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M14 5l7 7m0 0l-7 7m7-7H3"
            />
          </svg>
        </a>
      </div>
    </div>
  )
}
