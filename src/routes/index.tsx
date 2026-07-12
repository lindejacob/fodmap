import { createFileRoute } from "@tanstack/react-router"
import { useEffect, useState } from "react"
import Autocomplete from "@/components/shadcn-studio/autocomplete/autocomplete-09"
import { FoodStats } from "@/components/foodstats/foodstats"
import type { FodmapItem } from "@/types/fodmap"

export const Route = createFileRoute("/")({ component: App })

function App() {
  const [selected, setSelected] = useState<FodmapItem | null>(null)

  useEffect(() => {
    function onSelect(e: Event) {
      const detail = (e as CustomEvent)?.detail
      if (detail && detail.item) setSelected(detail.item as FodmapItem)
    }

    window.addEventListener("fodmap:select", onSelect)
    return () => window.removeEventListener("fodmap:select", onSelect)
  }, [])

  return (
    <div className="flex min-h-svh w-full flex-col items-center gap-6 p-6">
      <Autocomplete />
      <FoodStats foodId={selected ? Number(selected.id) : undefined} />
    </div>
  )
}
