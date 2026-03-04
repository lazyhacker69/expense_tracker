'use client';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Trash2, Edit2 } from 'lucide-react';

export default function TransactionList({ transactions, onDelete, onEdit, editingId }) {
  if (transactions.length === 0) {
    return (
      <Card className='border-2 border-dashed p-8 text-center'>
        <p className='text-gray-500'>No transactions yet. Add one to get started!</p>
      </Card>
    );
  }

  const sortedTransactions = [...transactions].sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  );

  return (
    <div className='space-y-3'>
      {sortedTransactions.map((transaction) => (
        <Card
          key={transaction.id}
          className={`p-4 flex items-center justify-between transition-all ${
            editingId === transaction.id
              ? 'ring-2 ring-blue-500 bg-blue-50'
              : 'hover:shadow-md'
          }`}
        >
          <div className='flex-1'>
            <div className='flex items-center gap-3'>
              <div
                className={`w-3 h-3 rounded-full ${
                  transaction.type === 'income' ? 'bg-green-500' : 'bg-red-500'
                }`}
              />
              <div>
                <p className='font-semibold text-gray-900'>{transaction.category}</p>
                <p className='text-sm text-gray-600'>{transaction.description}</p>
                <p className='text-xs text-gray-500 mt-1'>{transaction.date}</p>
              </div>
            </div>
          </div>

          <div className='flex items-center gap-4'>
            <div className='text-right'>
              <p
                className={`text-lg font-bold ${
                  transaction.type === 'income' ? 'text-green-600' : 'text-red-600'
                }`}
              >
                {transaction.type === 'income' ? '+' : '-'}₹{transaction.amount.toFixed(2)}
              </p>
            </div>

            <div className='flex gap-2'>
              <Button
                variant='ghost'
                size='sm'
                onClick={() => onEdit(transaction)}
                className='text-blue-600 hover:bg-blue-50'
              >
                <Edit2 className='w-4 h-4' />
              </Button>
              <Button
                variant='ghost'
                size='sm'
                onClick={() => onDelete(transaction.id)}
                className='text-red-600 hover:bg-red-50'
              >
                <Trash2 className='w-4 h-4' />
              </Button>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}
