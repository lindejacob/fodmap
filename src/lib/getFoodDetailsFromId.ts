import foodData from "../../data/fodmap_repo.json"
import type { FodmapItem, FodmapRepository } from "@/types/fodmap"
import { find } from "lodash"

const fodmapData = foodData as FodmapRepository

export function getFoodDetailsFromId(id: number): FodmapItem | null {
    const foodItem = find(fodmapData, (item) => item.id === String(id))

    return foodItem ?? null
}