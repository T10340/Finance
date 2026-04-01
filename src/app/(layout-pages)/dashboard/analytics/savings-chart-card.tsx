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
  { month: "January", desktop: 50 },
  { month: "February", desktop: 120 },
  { month: "March", desktop: 80 },
  { month: "April", desktop: 150 },
  { month: "May", desktop: 110 },
  { month: "June", desktop: 90 },

]

const chartConfig = {
  desktop: {
    label: "Épargne",
    color: "var(--chart-4)",
  },
} satisfies ChartConfig

export default function SavingsChartCard() {
  const [epargne, setEpargne] = useState("$0")

  useEffect(() => {
    const updateEpargne = () => {
      const saved = localStorage.getItem("epargne")
      if (saved) setEpargne(`$${Number(saved).toLocaleString()}`)
    }
    updateEpargne()
    window.addEventListener("financialsUpdated", updateEpargne)
    return () => window.removeEventListener("financialsUpdated", updateEpargne)
  }, [])

  return (
    <Card className="overflow-hidden h-full">
      <CardHeader>
        <div>
          <CardDescription className="text-lg">Total Épargne</CardDescription>
          <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
            {epargne}
          </CardTitle>
        </div>
        <div className="flex items-center gap-1 text-sm font-medium text-blue-600">
          <Badge
            variant="outline"
            className="gap-1 rounded-full text-blue-600"
          >
            <TrendingUp className="h-4 w-4" />
            +5.2%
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
