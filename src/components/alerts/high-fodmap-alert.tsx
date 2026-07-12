import { Alert, AlertTitle } from "@/components/ui/alert"
import { TriangleAlertIcon } from "lucide-react"

export function HighFodmapAlert() {
  return (
    <Alert className="border-none bg-destructive text-white dark:bg-destructive/60">
      <TriangleAlertIcon />
      <AlertTitle>High Fodmap</AlertTitle>
    </Alert>
  )
}
