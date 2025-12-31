import React, { useState, useEffect, useMemo } from 'react';
import { Wallet, LayoutDashboard, List, Activity, TrendingUp, TrendingDown, DollarSign, Menu, X } from 'lucide-react';
import TransactionForm from './components/TransactionForm';
import TransactionList from './components/TransactionList';
import Charts from './components/Charts';
import { CURRENCY_SYMBOL } from './constants';
import { getFinancialAdvice } from './services/financeLogic';

const App = () => {
    // -- STATE --
    const [transactions, setTransactions] = useState([]);
    const [activeTab, setActiveTab] = useState('dashboard');
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    // -- MEMOIZED ADVICE --
    const advice = useMemo(() => getFinancialAdvice(transactions), [transactions]);

    // -- EFFECTS --
    useEffect(() => {
        fetchTransactions();
    }, []);

    const fetchTransactions = async () => {
        try {
            const response = await fetch('http://localhost:8000/api/get_transactions.php');
            const data = await response.json();
            setTransactions(data);
        } catch (error) {
            console.error('Failed to fetch transactions', error);
        }
    };

    // -- HANDLERS --
    const addTransaction = async (transaction) => {
        try {
            const response = await fetch('http://localhost:8000/api/add_transaction.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(transaction),
            });
            if (response.ok) fetchTransactions();
        } catch (error) { console.error('Error adding transaction', error); }
    };

    const deleteTransaction = async (id) => {
        try {
            const response = await fetch('http://localhost:8000/api/delete_transaction.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ id }),
            });
            if (response.ok) fetchTransactions();
        } catch (error) { console.error('Error deleting transaction', error); }
    };

    // -- STATS --
    const stats = useMemo(() => {
        return transactions.reduce((acc, curr) => {
            const amount = parseFloat(curr.amount);
            if (curr.type === 'income') {
                acc.totalIncome += amount;
                acc.balance += amount;
            } else {
                acc.totalExpense += amount;
                acc.balance -= amount;
            }
            return acc;
        }, { totalIncome: 0, totalExpense: 0, balance: 0 });
    }, [transactions]);

    const NavItem = ({ id, label, icon: Icon }) => (
        <button
            onClick={() => {
                setActiveTab(id);
                setIsMobileMenuOpen(false);
            }}
            className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all font-medium ${activeTab === id
                ? 'bg-primary-600/10 text-primary-600 shadow-sm'
                : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                }`}
        >
            <Icon size={20} className={activeTab === id ? 'text-primary-600' : 'text-slate-400 group-hover:text-slate-600'} />
            <span>{label}</span>
        </button>
    );

    return (
        <div className="min-h-screen bg-slate-50 font-sans flex text-slate-900">
            {/* Sidebar Desktop */}
            <aside className="hidden lg:flex flex-col w-72 bg-white border-r border-slate-100 h-screen fixed">
                <div className="p-8">
                    <div className="flex items-center gap-3">
                        <div className="bg-primary-600 p-2 rounded-xl shadow-lg shadow-primary-600/20">
                            <Wallet className="text-white" size={24} />
                        </div>
                        <span className="text-2xl font-bold tracking-tight text-slate-900">ZenBudget</span>
                    </div>
                </div>

                <nav className="flex-1 px-4 space-y-2">
                    <NavItem id="dashboard" label="Dashboard" icon={LayoutDashboard} />
                    <NavItem id="transactions" label="Transactions" icon={List} />
                </nav>

                <div className="p-4 m-4 bg-primary-50 rounded-2xl border border-primary-100">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="bg-primary-100 p-1.5 rounded-lg">
                            <Activity size={16} className="text-primary-600" />
                        </div>
                        <span className="text-sm font-semibold text-primary-800">Financial Insight</span>
                    </div>
                    <p className="text-sm font-medium text-primary-900 mb-1">{advice.summary}</p>
                    <ul className="text-[10px] text-primary-600 leading-relaxed list-disc ml-4 space-y-1">
                        {advice.tips.map((tip, i) => <li key={i}>{tip}</li>)}
                    </ul>
                </div>
            </aside>

            {/* Mobile Header */}
            <div className="lg:hidden fixed top-0 w-full z-40 bg-white/80 backdrop-blur-md border-b border-slate-100 px-4 h-16 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <div className="bg-primary-600 p-1.5 rounded-lg">
                        <Wallet className="text-white" size={20} />
                    </div>
                    <span className="text-xl font-bold text-slate-900">ZenBudget</span>
                </div>
                <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
                    {isMobileMenuOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div className="lg:hidden fixed inset-0 z-30 bg-white pt-20 px-4">
                    <nav className="space-y-2">
                        <NavItem id="dashboard" label="Dashboard" icon={LayoutDashboard} />
                        <NavItem id="transactions" label="Transactions" icon={List} />
                    </nav>
                </div>
            )}

            {/* Main Content */}
            <main className="flex-1 lg:ml-72 p-4 lg:p-8 pt-20 lg:pt-8 overflow-y-auto">
                <header className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900">
                            {activeTab === 'dashboard' ? 'Financial Overview' : 'Recent Transactions'}
                        </h1>
                        <p className="text-slate-500 text-sm mt-1">Welcome back, here's what's happening today.</p>
                    </div>
                    <div className="flex gap-3">
                        <div className="bg-white px-4 py-2 rounded-lg border border-slate-200 text-sm font-medium text-slate-600 shadow-sm">
                            {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                        </div>
                    </div>
                </header>

                {activeTab === 'dashboard' && (
                    <div className="space-y-8 animate-fade-in">
                        {/* Stats Cards */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-6 rounded-2xl shadow-xl shadow-slate-900/10 text-white relative overflow-hidden group">
                                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                                    <Wallet size={80} />
                                </div>
                                <p className="text-slate-400 text-sm font-medium mb-1">Total Balance</p>
                                <h3 className="text-3xl font-bold">{CURRENCY_SYMBOL}{stats.balance.toFixed(2)}</h3>
                            </div>

                            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 group hover:border-emerald-100 transition-colors">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="p-2 bg-emerald-100 rounded-lg text-emerald-600">
                                        <TrendingUp size={20} />
                                    </div>
                                    <span className="text-slate-500 text-sm font-medium">Total Income</span>
                                </div>
                                <h3 className="text-2xl font-bold text-emerald-600">+{CURRENCY_SYMBOL}{stats.totalIncome.toFixed(2)}</h3>
                            </div>

                            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 group hover:border-red-100 transition-colors">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="p-2 bg-red-100 rounded-lg text-red-600">
                                        <TrendingDown size={20} />
                                    </div>
                                    <span className="text-slate-500 text-sm font-medium">Total Expenses</span>
                                </div>
                                <h3 className="text-2xl font-bold text-red-600">-{CURRENCY_SYMBOL}{stats.totalExpense.toFixed(2)}</h3>
                            </div>
                        </div>

                        {/* Content Grid */}
                        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                            <div className="xl:col-span-2 space-y-8">
                                <Charts transactions={transactions} />
                            </div>
                            <div className="space-y-8">
                                <TransactionForm onAddTransaction={addTransaction} />
                                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                                    <h3 className="font-semibold text-slate-800 mb-4">Recent Activity</h3>
                                    <div className="space-y-4">
                                        {transactions.slice(0, 5).map(t => (
                                            <div key={t.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 transition-colors">
                                                <div className="flex items-center gap-3">
                                                    <div className={`p-2 rounded-full ${t.type === 'income' ? 'bg-emerald-100 text-emerald-600' : 'bg-red-100 text-red-600'}`}>
                                                        {t.type === 'income' ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                                                    </div>
                                                    <div>
                                                        <p className="text-sm font-medium text-slate-900">{t.description}</p>
                                                        <p className="text-xs text-slate-400">{t.date}</p>
                                                    </div>
                                                </div>
                                                <span className={`text-sm font-semibold ${t.type === 'income' ? 'text-emerald-600' : 'text-slate-600'}`}>
                                                    {t.type === 'income' ? '+' : '-'}{CURRENCY_SYMBOL}{Math.abs(t.amount)}
                                                </span>
                                            </div>
                                        ))}
                                        {transactions.length === 0 && <p className="text-sm text-slate-400 text-center">No transactions yet.</p>}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'transactions' && (
                    <div className="space-y-6 animate-slide-up">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <TransactionForm onAddTransaction={addTransaction} />
                            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center justify-center text-center">
                                <DollarSign size={48} className="text-slate-200 mb-4" />
                                <h3 className="text-slate-800 font-medium">Manage Your Money</h3>
                                <p className="text-slate-500 text-sm mt-2 max-w-xs">Keep track of every penny. Manage and delete transactions easily from the list below.</p>
                            </div>
                        </div>
                        <TransactionList transactions={transactions} onDeleteTransaction={deleteTransaction} />
                    </div>
                )}
            </main>
        </div>
    );
};

export default App;
