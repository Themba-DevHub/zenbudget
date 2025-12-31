import React from 'react';
import { Trash2, ArrowUpCircle, ArrowDownCircle, Search } from 'lucide-react';
import { CURRENCY_SYMBOL } from '../constants';

const TransactionList = ({ transactions, onDeleteTransaction }) => {
    if (transactions.length === 0) {
        return (
            <div className="card text-center py-16 flex flex-col items-center">
                <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4 text-3xl animate-bounce">
                    💸
                </div>
                <h3 className="text-slate-800 font-semibold text-lg">No transactions yet</h3>
                <p className="text-slate-500 text-sm mt-2 max-w-xs mx-auto">Start by adding your income or daily expenses to see your financial health.</p>
            </div>
        );
    }

    return (
        <div className="card p-0 overflow-hidden flex flex-col h-full">
            <div className="p-5 border-b border-slate-100 bg-white/50 backdrop-blur-sm sticky top-0 z-10 flex justify-between items-center">
                <h3 className="text-lg font-bold text-slate-800">Recent Transactions</h3>
                <span className="text-xs font-medium text-slate-400 bg-slate-100 px-2 py-1 rounded-full">{transactions.length} items</span>
            </div>

            <div className="overflow-y-auto max-h-[600px] divide-y divide-slate-50 custom-scrollbar">
                {transactions.map((transaction) => (
                    <div
                        key={transaction.id}
                        className="group flex items-center justify-between p-4 hover:bg-slate-50/80 transition-all duration-200"
                    >
                        <div className="flex items-center gap-4">
                            <div className={`p-2.5 rounded-xl shadow-sm transition-transform group-hover:scale-110 ${transaction.type === 'income' ? 'bg-emerald-100/50 text-emerald-600' : 'bg-red-100/50 text-red-600'}`}>
                                {transaction.type === 'income' ? <ArrowUpCircle size={22} strokeWidth={1.5} /> : <ArrowDownCircle size={22} strokeWidth={1.5} />}
                            </div>
                            <div className="flex flex-col">
                                <span className="text-sm font-semibold text-slate-800 group-hover:text-primary-700 transition-colors">{transaction.description}</span>
                                <div className="flex items-center gap-2 text-xs text-slate-500">
                                    <span className="bg-slate-100 px-1.5 py-0.5 rounded text-slate-600 font-medium">{transaction.category}</span>
                                    <span>•</span>
                                    <span>{transaction.date}</span>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center gap-4">
                            <span className={`font-bold text-sm tracking-tight ${transaction.type === 'income' ? 'text-emerald-600' : 'text-slate-700'}`}>
                                {transaction.type === 'income' ? '+' : '-'}{CURRENCY_SYMBOL}{parseFloat(transaction.amount).toFixed(2)}
                            </span>
                            <button
                                onClick={() => onDeleteTransaction(transaction.id)}
                                className="p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all opacity-0 group-hover:opacity-100 focus:opacity-100 translate-x-2 group-hover:translate-x-0"
                                aria-label="Delete"
                            >
                                <Trash2 size={16} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default TransactionList;
