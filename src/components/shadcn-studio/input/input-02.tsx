import { useId } from "react"

import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

const Search = () => {
  const id = useId()

  return (
    <section className="w-full max-w-xs space-y-2">
      <h1 className="mb-5 block">Search for ingredient</h1>
      <div className="flex items-center gap-4">
        <Input id={id} type="text" placeholder="Potato" />
        <Button>Search</Button>
      </div>
    </section>
  )
}

export default Search
