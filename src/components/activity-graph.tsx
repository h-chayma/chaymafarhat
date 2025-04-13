"use client"

import { useTheme } from "next-themes"

export default function ActivityGraph() {
  const { theme } = useTheme()
  const isDark = theme === "dark"

  const generateActivityData = () => {
    const data = []
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

    for (let month = 0; month < 12; month++) {
      const daysInMonth = new Date(2025, month + 1, 0).getDate()
      const monthData = []

      for (let day = 0; day < daysInMonth; day++) {
        const activity = Math.floor(Math.random() * 5)
        monthData.push(activity)
      }

      data.push({
        month: months[month],
        days: monthData,
      })
    }

    return data
  }

  const activityData = generateActivityData()

  const getActivityColor = (level: number) => {
    const colors = isDark
      ? ["#262626", "#fecdd3", "#fda4af", "#f43f5e", "#e11d48"]
      : ["#f1f5f9", "#fecdd3", "#fda4af", "#f43f5e", "#e11d48"]
    return colors[level]
  }

  return (
    <div className="p-6 pt-0 overflow-x-auto">
      <div className="flex min-w-[800px]">
        {activityData.map((month, monthIndex) => (
          <div key={monthIndex} className="flex flex-col">
            <div className="text-xs text-muted-foreground mb-1 text-center">{month.month}</div>
            <div className="grid grid-cols-7 gap-1">
              {Array(Math.ceil(month.days.length / 7))
                .fill(0)
                .map((_, weekIndex) => (
                  <div key={weekIndex} className="flex flex-col gap-1">
                    {Array(7)
                      .fill(0)
                      .map((_, dayIndex) => {
                        const dayInMonth = weekIndex * 7 + dayIndex
                        if (dayInMonth >= month.days.length) return <div key={dayIndex} className="w-3 h-3"></div>

                        const activityLevel = month.days[dayInMonth]
                        return (
                          <div
                            key={dayIndex}
                            className="w-3 h-3 rounded-sm"
                            style={{ backgroundColor: getActivityColor(activityLevel) }}
                            title={`${activityLevel} activities on ${month.month} ${dayInMonth + 1}, 2025`}
                          />
                        )
                      })}
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
