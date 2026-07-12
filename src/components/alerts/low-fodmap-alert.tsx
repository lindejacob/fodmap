import { Alert, AlertTitle } from "@/components/ui/alert"
import { CheckCheckIcon } from "lucide-react"

export function LowFodMapAlert() {
  return (
    <Alert className="border-none bg-green-600 text-white dark:bg-green-400">
      <CheckCheckIcon />
      <AlertTitle>Low FODMAP</AlertTitle>
    </Alert>
  )
}
