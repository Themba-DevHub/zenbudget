import React, { useMemo } from 'react';
import {
    PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend,
    BarChart, Bar, XAxis, YAxis, CartesianGrid, AreaChart, Area
} from 'recharts';
import { COLORS, CURRENCY_SYMBOL } from '../constants';

const Charts = ({ transactions }) => {
    const expenseTransactions = transactions.filter(t => t.type === 'expense');

    const categoryData = useMemo(() => {
        const map = new Map();
        expenseTransactions.forEach(t => {
            const amount = parseFloat(t.amount);
            const currentTotal = map.get(t.category) || 0;
            map.set(t.category, currentTotal + amount);
        });

        const data = [];
        map.forEach((value, key) => {
            data.push({ name: key, value: parseFloat(value.toFixed(2)) });
        });
        return data.sort((a, b) => b.value - a.value);
    }, [expenseTransactions]);

    const summaryData = useMemo(() => {
        let income = 0;
        let expense = 0;
        transactions.forEach(t => {
            const amount = parseFloat(t.amount);
            if (t.type === 'income') income += amount;
            else expense += amount;
        });
        return [
            { name: 'Income', value: income },
            { name: 'Expenses', value: expense }
        ];
    }, [transactions]);

    if (transactions.length === 0) {
        return (
            <div className="card h-full flex flex-col items-center justify-center min-h-[400px] border-dashed border-2 border-slate-200 bg-slate-50/50">
                <p className="text-slate-400 font-medium">Add transactions to see visual analytics</p>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="card">
                <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-bold text-slate-800">Expense Breakdown</h3>
                    <div className="text-xs font-medium text-slate-400 bg-slate-100 px-2.5 py-1 rounded-full">{expenseTransactions.length} items</div>
                </div>
                <div className="h-[320px] w-full">
                    {categoryData.length > 0 ? (
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={categoryData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={80}
                                    outerRadius={105}
                                    paddingAngle={3}
                                    dataKey="value"
                                    cornerRadius={4}
                                >
                                    {categoryData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="transparent" />
                                    ))}
                                </Pie>
                                <Tooltip
                                    formatter={(value) => `${CURRENCY_SYMBOL}${value.toFixed(2)}`}
                                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', padding: '12px', fontSize: '14px', fontWeight: '500' }}
                                />
                                <Legend
                                    verticalAlign="bottom"
                                    height={36}
                                    iconType="circle"
                                    formatter={(value) => <span className="text-slate-600 text-sm font-medium ml-1">{value}</span>}
                                />
                            </PieChart>
                        </ResponsiveContainer>
                    ) : (
                        <div className="h-full flex items-center justify-center text-slate-400 text-sm bg-slate-50/50 rounded-xl border border-dashed border-slate-200">
                            No expenses recorded yet.
                        </div>
                    )}
                </div>
            </div>

            <div className="card">
                <h3 className="text-lg font-bold text-slate-800 mb-6">Income vs Expenses</h3>
                <div className="h-[320px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart
                            data={summaryData}
                            margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                            barSize={60}
                        >
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                            <XAxis
                                dataKey="name"
                                axisLine={false}
                                tickLine={false}
                                tick={{ fill: '#64748b', fontSize: 14, fontWeight: 500 }}
                                dy={10}
                            />
                            <YAxis
                                axisLine={false}
                                tickLine={false}
                                tick={{ fill: '#94a3b8', fontSize: 12 }}
                                tickFormatter={(value) => `${CURRENCY_SYMBOL}${value}`}
                            />
                            <Tooltip
                                cursor={{ fill: '#f8fafc' }}
                                formatter={(value) => [`${CURRENCY_SYMBOL}${value.toFixed(2)}`, 'Amount']}
                                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', padding: '12px' }}
                            />
                            <defs>
                                <linearGradient id="incomeGradient" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor="#10b981" stopOpacity={0.8} />
                                    <stop offset="95%" stopColor="#10b981" stopOpacity={0.4} />
                                </linearGradient>
                                <linearGradient id="expenseGradient" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor="#ef4444" stopOpacity={0.8} />
                                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0.4} />
                                </linearGradient>
                            </defs>
                            <Bar dataKey="value" radius={[12, 12, 0, 0]}>
                                {summaryData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.name === 'Income' ? 'url(#incomeGradient)' : 'url(#expenseGradient)'} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
};

export default Charts;
