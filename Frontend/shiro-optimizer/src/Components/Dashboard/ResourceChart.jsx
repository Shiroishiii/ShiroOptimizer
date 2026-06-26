import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { liveResourceData } from '../../data/systemStats'
import Card from '../ui/Card'

export default function ResourceChart() {
  return (
    <Card className="col-span-12 h-80 p-6 lg:col-span-8">
      <div className="mb-6 flex items-center justify-between">
        <h3 className="text-xl font-bold text-white">Uso de recursos em tempo real</h3>
        <div className="flex items-center gap-2 text-xs text-on-muted">
          <span className="h-3 w-3 rounded-full bg-primary" />
          Uso atual
        </div>
      </div>
      <ResponsiveContainer height="75%" width="100%">
        <AreaChart data={liveResourceData}>
          <defs>
            <linearGradient id="resourceFill" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#8B5CF6" stopOpacity={0.35} />
              <stop offset="100%" stopColor="#8B5CF6" stopOpacity={0} />
            </linearGradient>
          </defs>
          <XAxis axisLine={false} dataKey="time" tick={{ fill: '#cbc3d7', fontSize: 12 }} tickLine={false} />
          <YAxis axisLine={false} tick={{ fill: '#cbc3d7', fontSize: 12 }} tickLine={false} />
          <Tooltip contentStyle={{ background: '#1a1a1a', border: '1px solid rgba(255,255,255,.1)', borderRadius: 12 }} />
          <Area dataKey="usage" fill="url(#resourceFill)" stroke="#8B5CF6" strokeWidth={3} type="monotone" />
        </AreaChart>
      </ResponsiveContainer>
    </Card>
  )
}
