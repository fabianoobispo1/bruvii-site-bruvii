import { ScrollArea } from './ui/scroll-area'

export function DashboardContent() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      <ScrollArea className="h-[calc(100vh-80px)] w-full overflow-x-auto">
        Pagina inicial.
      </ScrollArea>
    </div>
  )
}
