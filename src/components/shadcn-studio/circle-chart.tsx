"use client"

import {
  Label,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  RadialBar,
  RadialBarChart,
} from "recharts"

import { ChartContainer, type ChartConfig } from "@/components/ui/chart"

export const description = "A radial chart with text"

type CircleChartProps = {
  text: string
  value: number
}
export function CircleChart(props: CircleChartProps) {
  const clampedValue = Math.min(2, Math.max(0, props.value))

  const getFillColor = (value: number) => {
    if (value === 0) return "hsl(120, 100%, 50%)"
    if (value === 1) return "hsl(60, 100%, 50%)"
    if (value === 2) return "hsl(0, 100%, 50%)"
    return "hsl(0, 0%, 50%)"
  }

  const getChartValue = (value: number) => {
    return ((value + 1) / 3) * 2
  }

  const chartData = [
    {
      text: props.text,
      value: getChartValue(clampedValue),
      fill: getFillColor(clampedValue),
    },
  ]

  const chartConfig = {
    value: {
      label: props.text,
      color: getFillColor(clampedValue),
    },
  } satisfies ChartConfig

  return (
    <ChartContainer
      config={chartConfig}
      className="mx-auto aspect-square w-[250px]"
    >
      <RadialBarChart
        data={chartData}
        startAngle={270}
        endAngle={-90}
        outerRadius={90}
        innerRadius={80}
      >
        <PolarAngleAxis type="number" domain={[0, 2]} tick={false} />
        <PolarGrid
          gridType="circle"
          radialLines={false}
          stroke="none"
          className="first:fill-muted last:fill-background"
          polarRadius={[90, 80]}
        />
        <RadialBar dataKey="value" background cornerRadius={10} />
        <PolarRadiusAxis
          domain={[0, 2]}
          tick={false}
          tickLine={false}
          axisLine={false}
        >
          <Label
            content={({ viewBox }) => {
              if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                return (
                  <text
                    x={viewBox.cx}
                    y={viewBox.cy}
                    textAnchor="middle"
                    dominantBaseline="middle"
                  >
                    <tspan
                      x={viewBox.cx}
                      y={viewBox.cy}
                      className="fill-foreground text-4xl font-bold"
                    >
                      {clampedValue === 0 ? 'Low' : clampedValue === 1 ? 'Medium' : 'High'}
                    </tspan>
                    <tspan
                      x={viewBox.cx}
                      y={(viewBox.cy || 0) + 24}
                      className="fill-muted-foreground"
                    >
                      {props.text}
                    </tspan>
                  </text>
                )
              }
            }}
          />
        </PolarRadiusAxis>
      </RadialBarChart>
    </ChartContainer>
  )
}
