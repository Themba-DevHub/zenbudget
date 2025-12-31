/**
 * Provides financial insights and tips based on transaction history
 * Using standard application logic.
 */

export const getFinancialAdvice = (transactions) => {
    if (transactions.length === 0) {
        return {
            summary: "Start tracking your finances to see insights here.",
            tips: [
                "Add your first transaction to get started!",
                "Organize your spending by category.",
                "Set a monthly budget goal."
            ]
        };
    }

    const expenses = transactions.filter(t => t.type === 'expense');
    const income = transactions.filter(t => t.type === 'income');

    const totalExpenses = expenses.reduce((sum, t) => sum + parseFloat(t.amount), 0);
    const totalIncome = income.reduce((sum, t) => sum + parseFloat(t.amount), 0);

    const categoryTotals = expenses.reduce((acc, t) => {
        acc[t.category] = (acc[t.category] || 0) + parseFloat(t.amount);
        return acc;
    }, {});

    const topCategory = Object.entries(categoryTotals).sort((a, b) => b[1] - a[1])[0];

    const tips = [];
    let summary = "";

    if (totalIncome > totalExpenses) {
        summary = "Great job! You're spending less than you earn.";
        tips.push("Consider investing your surplus of " + (totalIncome - totalExpenses).toFixed(2) + ".");
    } else if (totalIncome < totalExpenses) {
        summary = "Warning: Your expenses exceed your income.";
        tips.push("Try to cut down on non-essential spending.");
    } else {
        summary = "You're breaking even this month.";
    }

    if (topCategory) {
        tips.push(`Your highest spending is on ${topCategory[0]} (${topCategory[1].toFixed(2)}).`);
    }

    tips.push("Always keep at least 3 months of expenses in an emergency fund.");

    if (expenses.length > 10) {
        tips.push("You have many small transactions. Consider consolidating subscriptions.");
    }

    return {
        summary,
        tips: tips.slice(0, 3)
    };
};
