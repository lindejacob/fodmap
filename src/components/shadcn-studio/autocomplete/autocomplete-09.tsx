"use client"

import type { ReactNode } from "react"
import { useEffect, useId, useState } from "react"

import { Autocomplete as AutocompletePrimitive } from "@base-ui/react/autocomplete"
import { LoaderCircleIcon } from "lucide-react"

import {
  Autocomplete,
  AutocompleteContent,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteList,
  AutocompleteStatus,
} from "@/components/ui/autocomplete"
import { Label } from "@/components/ui/label"
import { searchFood } from "@/lib/searchFood"
import type { FodmapItem } from "@/types/fodmap"

const AutocompleteWithAsync = () => {
  const id = useId()
  const [searchValue, setSearchValue] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [searchResults, setSearchResults] = useState<FodmapItem[]>([])
  const [error, setError] = useState<string | null>(null)

  const { contains } = AutocompletePrimitive.useFilter({ sensitivity: "base" })

  useEffect(() => {
    if (!searchValue) {
      setSearchResults([])
      setIsLoading(false)

      return undefined
    }

    setIsLoading(true)
    setError(null)

    let ignore = false

    async function fetchDevelopers() {
      try {
        const results = await searchFood(searchValue)

        if (!ignore) {
          setSearchResults(results)
        }
      } catch {
        if (!ignore) {
          setError("Failed to fetch foods. Please try again.")
          setSearchResults([])
        }
      } finally {
        if (!ignore) {
          setIsLoading(false)
        }
      }
    }

    const timeoutId = setTimeout(fetchDevelopers, 300)

    return () => {
      clearTimeout(timeoutId)
      ignore = true
    }
  }, [searchValue, contains])

  let status: ReactNode = ""

  if (isLoading) {
    status = (
      <div className="flex items-center gap-2">
        <LoaderCircleIcon className="size-4 animate-spin" />
        Searching foods...
      </div>
    )
  } else if (error) {
    status = error
  } else if (searchResults.length === 0 && searchValue) {
    status = `No foods found for "${searchValue}"`
  } else if (searchResults.length > 0) {
    status = `${searchResults.length} food${searchResults.length === 1 ? "" : "s"} found`
  } else if (!searchValue) {
    status = "Start typing to search foods..."
  }

  const shouldRenderPopup = searchValue !== ""

  return (
    <div className="w-full max-w-xs">
      <Autocomplete
        items={searchResults}
        value={searchValue}
        onValueChange={(val: string) => {
          setSearchValue(val)
          const match = searchResults.find((r) => r.name === val)
          if (match) {
            // dispatch a custom event with the selected food id
            window.dispatchEvent(
              new CustomEvent("fodmap:select", { detail: { id: match.id, item: match } })
            )
          }
        }}
        itemToStringValue={(item: unknown) => (item as FodmapItem).name}
        filter={null}
      >
        <div className="flex flex-col items-start gap-2">
          <Label htmlFor={id}>Search FODMAP food</Label>
          <AutocompleteInput
            id={id}
            placeholder="e.g. Potato, fennel, or tofu"
            showTrigger
            showClear
          />
        </div>
        {shouldRenderPopup && (
          <AutocompleteContent>
            <AutocompleteStatus>{status}</AutocompleteStatus>
            <AutocompleteList>
              {(member: FodmapItem) => (
                <AutocompleteItem
                  key={member.id}
                  value={member}
                  className="rounded-lg"
                >
                  <div className="flex items-center gap-2.5 truncate">
                    <div className="min-w-0 flex-1">
                      <div className="truncate font-medium">{member.name}</div>
                      <div className="truncate text-sm text-muted-foreground">
                        {member.category}
                        {member.qty ? ` · ${member.qty}` : ""}
                      </div>
                    </div>
                  </div>
                </AutocompleteItem>
              )}
            </AutocompleteList>
          </AutocompleteContent>
        )}
      </Autocomplete>
    </div>
  )
}

export default AutocompleteWithAsync
