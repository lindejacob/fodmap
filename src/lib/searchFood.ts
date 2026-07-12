import foodData from "../../data/fodmap_repo.json"
import { filter, includes, sortBy, toLower } from "lodash"

import type { FodmapItem, FodmapRepository } from "@/types/fodmap"
import { findDist } from "@/lib/findDistance"

const fodmapData = foodData as FodmapRepository

export async function searchFood(input: string): Promise<FodmapItem[]> {
    const query = toLower(input.trim())

    if (!query) {
        return fodmapData
    }

    const queryWords = query.split(/\s+/).filter(Boolean)
    const firstQueryWord = queryWords[0]
    const lastQueryWord = queryWords[queryWords.length - 1]

    const foodmapData = filter(
        fodmapData,
        (item) => includes(toLower(item.name), query) || includes(toLower(item.category), query)
    )

    return sortBy(foodmapData, (item) => {
        const name = toLower(item.name)
        const category = toLower(item.category)
        const searchableText = `${name} ${category}`.replace(/\./g, "")

        if (queryWords.length < 2) {
            const nameExactMatch = name === query
            const categoryExactMatch = category === query
            const nameIndex = name.indexOf(query)
            const categoryIndex = category.indexOf(query)

            return [
                nameExactMatch ? 0 : 1,
                categoryExactMatch ? 0 : 1,
                nameIndex === -1 ? null : nameIndex,
                categoryIndex === -1 ? null : categoryIndex,
                name.length,
            ]
        }

        const distance = findDist(searchableText, firstQueryWord, lastQueryWord)

        return [distance, name.length]
    })
}