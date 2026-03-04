"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
} from "recharts";

export default function MonthlySummary({ transactions }) {
  // Process data by month
  const monthlyData = {};

  transactions.forEach((transaction) => {
    const date = new Date(transaction.date);
    const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
    const monthLabel = date.toLocaleDateString("en-US", {
      month: "short",
      year: "numeric",
    });

    if (!monthlyData[monthKey]) {
      monthlyData[monthKey] = {
        month: monthLabel,
        income: 0,
        expense: 0,
        net: 0,
      };
    }

    if (transaction.type === "income") {
      monthlyData[monthKey].income += transaction.amount;
    } else {
      monthlyData[monthKey].expense += transaction.amount;
    }
    monthlyData[monthKey].net =
      monthlyData[monthKey].income - monthlyData[monthKey].expense;
  });

  const chartData = Object.values(monthlyData).sort(
    (a, b) => new Date(`01-${a.month}`) - new Date(`01-${b.month}`),
  );

  if (chartData.length === 0) {
    return (
      <Card>
        <CardContent className="p-8 text-center">
          <p className="text-gray-500">
            No data available yet. Add transactions to see the chart.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Pie Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Income vs Expenses</CardTitle>
          <CardDescription>Overall distribution</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Tooltip
                formatter={(value) => `₹${value.toFixed(2)}`}
                contentStyle={{
                  backgroundColor: "#f3f4f6",
                  border: "none",
                  borderRadius: "8px",
                }}
              />
              <Legend />
              <Pie
                data={[
                  {
                    name: "Income",
                    value: chartData.reduce(
                      (sum, item) => sum + item.income,
                      0,
                    ),
                  },
                  {
                    name: "Expense",
                    value: chartData.reduce(
                      (sum, item) => sum + item.expense,
                      0,
                    ),
                  },
                ]}
                cx="50%"
                cy="50%"
                outerRadius={100}
                label
                dataKey="value"
              >
                <Cell fill="#10b981" />
                <Cell fill="#ef4444" />
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
      {/* Summary Table */}
      <Card>
        <CardHeader>
          <CardTitle>Monthly Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="px-4 py-2 text-left font-semibold">Month</th>
                  <th className="px-4 py-2 text-right font-semibold">Income</th>
                  <th className="px-4 py-2 text-right font-semibold">
                    Expense
                  </th>
                  <th className="px-4 py-2 text-right font-semibold">Net</th>
                </tr>
              </thead>
              <tbody>
                {chartData.map((row, idx) => (
                  <tr key={idx} className="border-b hover:bg-gray-50">
                    <td className="px-4 py-3 text-gray-900">{row.month}</td>
                    <td className="px-4 py-3 text-right text-green-600 font-semibold">
                      ₹{row.income.toFixed(2)}
                    </td>
                    <td className="px-4 py-3 text-right text-red-600 font-semibold">
                      ₹{row.expense.toFixed(2)}
                    </td>
                    <td
                      className={`px-4 py-3 text-right font-bold ${
                        row.net >= 0 ? "text-green-600" : "text-red-600"
                      }`}
                    >
                      ₹{row.net.toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
