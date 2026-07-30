import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import Card from '../Ui/Card'
import { useSystemStore } from '../../store/systemStore'

const PLACEHOLDER = Array.from({ length: 8 }, () => ({ time: '--:--', usage: 0 }))

export default function ResourceChart() {
  const cpuHistory = useSystemStore((s) => s.cpuHistory)
  const ramHistory = useSystemStore((s) => s.ramHistory)

  const data = cpuHistory.length > 0
    ? cpuHistory.map((c, i) => ({
        time: c.time,
        CPU: c.usage,
        RAM: ramHistory[i]?.usage ?? 0,
      }))
    : PLACEHOLDER

  return (
    <Card className="col-span-12 h-80 p-6 lg:col-span-8">
      <div className="mb-6 flex items-center justify-between">
        <h3 className="text-xl font-bold text-white">Uso de recursos em tempo real</h3>
        <div className="flex items-center gap-4 text-xs text-on-muted">
          <span className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-full bg-primary" /> CPU
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-full bg-tertiary" /> RAM
          </span>
        </div>
      </div>
      <ResponsiveContainer height="75%" width="100%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id="cpuFill" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#8B5CF6" stopOpacity={0.35} />
              <stop offset="100%" stopColor="#8B5CF6" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="ramFill" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#adc6ff" stopOpacity={0.25} />
              <stop offset="100%" stopColor="#adc6ff" stopOpacity={0} />
            </linearGradient>
          </defs>
          <XAxis axisLine={false} dataKey="time" tick={{ fill: '#cbc3d7', fontSize: 12 }} tickLine={false} />
          <YAxis axisLine={false} domain={[0, 100]} tick={{ fill: '#cbc3d7', fontSize: 12 }} tickLine={false} unit="%" />
          <Tooltip
            contentStyle={{ background: '#1a1a1a', border: '1px solid rgba(255,255,255,.1)', borderRadius: 12 }}
            formatter={(v, name) => [`${v}%`, name]}
          />
          <Area dataKey="CPU" fill="url(#cpuFill)" stroke="#8B5CF6" strokeWidth={3} type="monotone" />
          <Area dataKey="RAM" fill="url(#ramFill)" stroke="#adc6ff" strokeWidth={2} type="monotone" />
        </AreaChart>
      </ResponsiveContainer>
    </Card>
  )
}
