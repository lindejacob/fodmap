import { getFoodDetailsFromId } from "@/lib/getFoodDetailsFromId"
import { CircleChart } from "../shadcn-studio/circle-chart"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card"
import { LowFodMapAlert } from "../alerts/low-fodmap-alert"
import { HighFodmapAlert } from "../alerts/high-fodmap-alert"

type FoodStatsProps = {
  foodId?: number
}

export function FoodStats({ foodId }: FoodStatsProps) {
  if (foodId == null) {
    return null
  }

  const foodData = foodId != null ? getFoodDetailsFromId(foodId) : null

  return (
    <Card className="w-full max-w-none">
      <CardHeader>
        <CardTitle>{foodData?.name ?? "Search FODMAP food"}</CardTitle>
        <CardDescription>
          {foodData
            ? foodData.category
            : "Type a food name to find matching items in the dataset."}
        </CardDescription>
      </CardHeader>
      <CardContent>
        {foodData?.fodmap === "low" && <LowFodMapAlert />}
        {foodData?.fodmap === "high" && <HighFodmapAlert />}

        <div className="flex flex-wrap gap-4">
          <CircleChart
            text="Oligos"
            value={foodData?.details?.oligos ?? 0}
          ></CircleChart>
          <CircleChart
            text="Fructose"
            value={foodData?.details?.fructose ?? 0}
          ></CircleChart>
          <CircleChart
            text="Polyols"
            value={foodData?.details?.polyols ?? 0}
          ></CircleChart>
          <CircleChart
            text="Lactose"
            value={foodData?.details?.lactose ?? 0}
          ></CircleChart>
        </div>
      </CardContent>
    </Card>
  )
}
