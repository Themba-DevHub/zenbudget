import React, { useState, useEffect } from 'react';
import { Plus, Minus, Calendar, Tag, FileText, CheckCircle2 } from 'lucide-react';
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES, CURRENCY_SYMBOL } from '../constants';

const TransactionForm = ({ onAddTransaction }) => {
    const [type, setType] = useState('expense');
    const [description, setDescription] = useState('');
    const [amount, setAmount] = useState('');
    const [category, setCategory] = useState(EXPENSE_CATEGORIES[0]);
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!description || !amount || !category) return;

        onAddTransaction({
            description,
            amount: parseFloat(amount),
            type,
            category,
            date,
        });

        setDescription('');
        setAmount('');
    };

    const categories = type === 'expense' ? EXPENSE_CATEGORIES : INCOME_CATEGORIES;

    useEffect(() => {
        if (!categories.includes(category)) {
            setCategory(categories[0]);
        }
    }, [type, categories, category]);

    return (
        <div className="card h-full">
            <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
                <div className="bg-primary-100 p-1.5 rounded-lg text-primary-600">
                    <Plus size={18} />
                </div>
                Add Transaction
            </h3>
            <form onSubmit={handleSubmit} className="space-y-5">

                {/* Type Switcher */}
                <div className="grid grid-cols-2 gap-2 bg-slate-50 p-1 rounded-xl border border-slate-100">
                    <button
                        type="button"
                        onClick={() => setType('income')}
                        className={`flex items-center justify-center gap-2 py-2.5 text-sm font-semibold rounded-lg transition-all duration-200 ${type === 'income'
                                ? 'bg-emerald-500 text-white shadow-md shadow-emerald-500/20'
                                : 'text-slate-500 hover:text-slate-700 hover:bg-slate-200/50'
                            }`}
                    >
                        <Plus size={16} /> Income
                    </button>
                    <button
                        type="button"
                        onClick={() => setType('expense')}
                        className={`flex items-center justify-center gap-2 py-2.5 text-sm font-semibold rounded-lg transition-all duration-200 ${type === 'expense'
                                ? 'bg-red-500 text-white shadow-md shadow-red-500/20'
                                : 'text-slate-500 hover:text-slate-700 hover:bg-slate-200/50'
                            }`}
                    >
                        <Minus size={16} /> Expense
                    </button>
                </div>

                {/* Amount */}
                <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Amount</label>
                    <div className="relative group">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-semibold group-focus-within:text-primary-500 transition-colors">{CURRENCY_SYMBOL}</span>
                        <input
                            type="number"
                            step="0.01"
                            min="0"
                            placeholder="0.00"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            className="input-field pl-10 text-lg font-medium"
                            required
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Date */}
                    <div>
                        <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Date</label>
                        <div className="relative">
                            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                            <input
                                type="date"
                                value={date}
                                onChange={(e) => setDate(e.target.value)}
                                className="input-field pl-10 text-sm"
                                required
                            />
                        </div>
                    </div>
                    {/* Category */}
                    <div>
                        <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Category</label>
                        <div className="relative">
                            <Tag className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                            <select
                                value={category}
                                onChange={(e) => setCategory(e.target.value)}
                                className="input-field pl-10 text-sm appearance-none"
                            >
                                {categories.map((cat) => (
                                    <option key={cat} value={cat}>{cat}</option>
                                ))}
                            </select>
                        </div>
                    </div>
                </div>

                {/* Description */}
                <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Description</label>
                    <div className="relative">
                        <FileText className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                        <input
                            type="text"
                            placeholder="e.g. Weekly Groceries"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            className="input-field pl-10 text-sm"
                            required
                        />
                    </div>
                </div>

                <button
                    type="submit"
                    className="w-full btn btn-primary flex items-center justify-center gap-2 mt-4"
                >
                    <CheckCircle2 size={18} />
                    Add Transaction
                </button>
            </form>
        </div>
    );
};

export default TransactionForm;
