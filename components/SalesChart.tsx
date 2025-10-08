
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Jan', sales: 4000, revenue: 2400 },
  { name: 'Feb', sales: 3000, revenue: 1398 },
  { name: 'Mar', sales: 2000, revenue: 9800 },
  { name: 'Apr', sales: 2780, revenue: 3908 },
  { name: 'May', sales: 1890, revenue: 4800 },
  { name: 'Jun', sales: 2390, revenue: 3800 },
  { name: 'Jul', sales: 3490, revenue: 4300 },
  { name: 'Aug', sales: 4100, revenue: 2800 },
  { name: 'Sep', sales: 3100, revenue: 5200 },
  { name: 'Oct', sales: 2500, revenue: 3400 },
  { name: 'Nov', sales: 3800, revenue: 4100 },
  { name: 'Dec', sales: 4300, revenue: 4500 },
];

const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-700 p-2 border border-slate-600 rounded-md shadow-lg">
          <p className="label text-white font-bold">{`${label}`}</p>
          <p className="intro text-cyan-400">{`Sales : $${payload[0].value}`}</p>
          <p className="intro text-indigo-400">{`Revenue : $${payload[1].value}`}</p>
        </div>
      );
    }
  
    return null;
  };

export const SalesChart: React.FC = () => {
  return (
    <div className="bg-slate-800 p-6 rounded-lg shadow-lg h-96">
      <h3 className="text-xl font-bold text-white mb-4">Sales Analytics</h3>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
          <XAxis dataKey="name" stroke="#94a3b8" />
          <YAxis stroke="#94a3b8" />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(100, 116, 139, 0.1)' }} />
          <Legend wrapperStyle={{ color: '#e2e8f0' }}/>
          <Line type="monotone" dataKey="sales" stroke="#22d3ee" strokeWidth={2} activeDot={{ r: 8 }} />
          <Line type="monotone" dataKey="revenue" stroke="#818cf8" strokeWidth={2} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};
