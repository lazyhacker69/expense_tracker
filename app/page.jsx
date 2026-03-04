'use client';

import { useState, useEffect } from 'react';
import ExpenseForm from '@/components/ExpenseForm';
import TransactionList from '@/components/TransactionList';
import MonthlySummary from '@/components/MonthlySummary';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function ExpenseTracker() {
  const [transactions, setTransactions] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editingData, setEditingData] = useState(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleAddTransaction = (transaction) => {
    if (editingId) {
      setTransactions(
        transactions.map((t) =>
          t.id === editingId ? { ...transaction, id: editingId } : t
        )
      );
      setEditingId(null);
      setEditingData(null);
    } else {
      setTransactions([
        ...transactions,
        { ...transaction, id: Date.now() },
      ]);
    }
  };

  const handleDeleteTransaction = (id) => {
    setTransactions(transactions.filter((t) => t.id !== id));
    if (editingId === id) {
      setEditingId(null);
      setEditingData(null);
    }
  };

  const handleEditTransaction = (transaction) => {
    setEditingId(transaction.id);
    setEditingData(transaction);
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditingData(null);
  };

  if (!mounted) {
    return (
      <main className='min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 p-4 md:p-8'>
        <div className='mx-auto max-w-6xl'>
          <div className='mb-8'>
            <h1 className='text-4xl font-bold text-gray-900'>Expense Tracker</h1>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className='min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 p-4 md:p-8'>
      <div className='mx-auto max-w-6xl'>
        <div className='mb-8'>
          <h1 className='text-4xl font-bold text-gray-900'>Expense Tracker</h1>
          <p className='mt-2 text-gray-600'>
            Manage your income and expenses efficiently
          </p>
        </div>

        <div className='grid gap-8 lg:grid-cols-3'>
          {/* Form Section */}
          <div className='lg:col-span-1'>
            <ExpenseForm
              onAddTransaction={handleAddTransaction}
              editingData={editingData}
              editingId={editingId}
              onCancelEdit={handleCancelEdit}
            />
          </div>

          {/* Right Section */}
          <div className='lg:col-span-2 space-y-6'>
            {/* Summary Cards */}
            <div className='grid gap-4 md:grid-cols-3'>
              <Card>
                <CardHeader className='pb-3'>
                  <CardTitle className='text-sm font-medium text-gray-600'>
                    Total Income
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className='text-2xl font-bold text-green-600'>
                    ₹{transactions
                      .filter((t) => t.type === 'income')
                      .reduce((sum, t) => sum + parseFloat(t.amount || 0), 0)
                      .toFixed(2)}
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className='pb-3'>
                  <CardTitle className='text-sm font-medium text-gray-600'>
                    Total Expenses
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className='text-2xl font-bold text-red-600'>
                    ₹{transactions
                      .filter((t) => t.type === 'expense')
                      .reduce((sum, t) => sum + parseFloat(t.amount || 0), 0)
                      .toFixed(2)}
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className='pb-3'>
                  <CardTitle className='text-sm font-medium text-gray-600'>
                    Balance
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {(() => {
                    const income = transactions
                      .filter((t) => t.type === 'income')
                      .reduce((sum, t) => sum + parseFloat(t.amount || 0), 0);
                    const expense = transactions
                      .filter((t) => t.type === 'expense')
                      .reduce((sum, t) => sum + parseFloat(t.amount || 0), 0);
                    const balance = income - expense;
                    return (
                      <p className={`text-2xl font-bold ${balance >= 0 ? 'text-blue-600' : 'text-orange-600'}`}>
                        ₹{balance.toFixed(2)}
                      </p>
                    );
                  })()}
                </CardContent>
              </Card>
            </div>

            {/* Tabs */}
            <Tabs defaultValue='transactions' className='w-full'>
              <TabsList className='grid w-full grid-cols-2'>
                <TabsTrigger value='transactions'>Transactions</TabsTrigger>
                <TabsTrigger value='summary'>Monthly Summary</TabsTrigger>
              </TabsList>

              <TabsContent value='transactions' className='mt-6'>
                <TransactionList
                  transactions={transactions}
                  onDelete={handleDeleteTransaction}
                  onEdit={handleEditTransaction}
                  editingId={editingId}
                />
              </TabsContent>

              <TabsContent value='summary' className='mt-6'>
                <MonthlySummary transactions={transactions} />
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </main>
  );
}
