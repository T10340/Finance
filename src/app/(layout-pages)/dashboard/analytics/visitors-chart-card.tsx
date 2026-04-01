"use client"

import React, { useState, useEffect } from "react"
import { TrendingUp } from "lucide-react"
import { Bar, BarChart, XAxis } from "recharts"

import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  type ChartConfig,
} from "@/components/ui/chart"

const chartData = [
  { month: "January", desktop: 163 },
  { month: "February", desktop: 305 },
  { month: "March", desktop: 187 },
  { month: "April", desktop: 342 },
  { month: "May", desktop: 256 },
  { month: "June", desktop: 198 },
   
]

const chartConfig = {
  desktop: {
    label: "Dépenses",
    color: "var(--chart-2)",
  },
} satisfies ChartConfig

export default function VisitorsChartCard() {
  const [depenses, setDepenses] = useState("$0")

  useEffect(() => {
    const updateDepenses = () => {
      const saved = localStorage.getItem("depenses")
      if (saved) setDepenses(`$${Number(saved).toLocaleString()}`)
    }
    updateDepenses()
    window.addEventListener("financialsUpdated", updateDepenses)
    return () => window.removeEventListener("financialsUpdated", updateDepenses)
  }, [])

  return (
    <Card className="overflow-hidden h-full">
      <CardHeader>
        <div>
          <CardDescription className="text-lg">Total Dépenses</CardDescription>
          <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
            {depenses}
          </CardTitle>
        </div>
        <div className="flex items-center gap-1 text-sm font-medium text-red-600">
          <Badge
            variant="outline"
            className="gap-1 rounded-full text-red-600"
          >
            <TrendingUp className="h-4 w-4" />
            +8.4%
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
       <ChartContainer config={chartConfig} className="mt-0 h-full w-full">
        <BarChart
          data={chartData}
          margin={{ left: 0, right: 0 }}
          barSize={18}
        >
          <XAxis
            hide
            dataKey="month"
            axisLine={false}
            tickLine={false}
          />

          <Bar
            dataKey="desktop"
            fill="var(--color-desktop)"
            radius={[6, 6, 0, 0]}
          />
        </BarChart>
      </ChartContainer>
      </CardContent>
    </Card>
  )
}
