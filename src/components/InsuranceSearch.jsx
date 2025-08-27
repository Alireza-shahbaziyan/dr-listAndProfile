"use client"

import { useState } from "react"
import { Search } from "lucide-react"

export default function InsuranceSearch() {
  const [searchQuery, setSearchQuery] = useState("")

  const handleSearch = (e) => {
    e.preventDefault()
    // Handle search functionality here
    console.log("Searching for:", searchQuery)
  }

  return (
    <div className="" dir="rtl">
      <div className="bg-card-bg rounded-3xl p-6">
        <h2 className="text-text-primary md:text-lg mb-4 text-sm">
          بیمه مورد نظر خود را جستجو کنید
        </h2>
        <form onSubmit={handleSearch} className="flex gap-4">
          <div className="relative w-full md:w-72">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-primary md:text-text-secondary pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-accent-purple text-text-primary rounded-xl py-2 pr-10 pl-4 outline-none focus:ring-2 focus:ring-accent-blue-light placeholder:text-text-primary transition-all"
              placeholder="جستجو..."
            />
          </div>



          <button
            type="submit"
            className="w-32 text-accent-blue-light border border-accent-blue-light hover:bg-accent-blue-light hover:text-primary px-6 py-2 rounded-2xl transition-colors"
          >
            بررسی
          </button>
        </form>
      </div>
    </div>
  )
}