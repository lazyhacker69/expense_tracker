'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const CATEGORIES = {
  income: ['Salary', 'Freelance', 'Investment', 'Gift', 'Other'],
  expense: ['Food', 'Transport', 'Utilities', 'Entertainment', 'Shopping', 'Other'],
};

const getDefaultDate = () => {
  return new Date().toISOString().split('T')[0];
};

export default function ExpenseForm({
  onAddTransaction,
  editingData,
  editingId,
  onCancelEdit,
}) {
  const [type, setType] = useState(editingData?.type || 'expense');
  const [category, setCategory] = useState(editingData?.category || '');
  const [amount, setAmount] = useState(editingData?.amount || '');
  const [description, setDescription] = useState(editingData?.description || '');
  const [date, setDate] = useState(editingData?.date || '');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (!editingData?.date) {
      setDate(getDefaultDate());
    }
  }, [editingData]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!amount || !category || !description) {
      alert('Please fill all fields');
      return;
    }
    onAddTransaction({
      type,
      category,
      amount: parseFloat(amount),
      description,
      date,
    });
    resetForm();
  };

  const resetForm = () => {
    setType('expense');
    setCategory('');
    setAmount('');
    setDescription('');
    setDate(getDefaultDate());
  };

  const handleCancel = () => {
    resetForm();
    onCancelEdit();
  };

  if (!mounted) {
    return (
      <Card className='border-0 shadow-lg'>
        <CardHeader>
          <CardTitle>Add Transaction</CardTitle>
          <CardDescription>Add a new income or expense</CardDescription>
        </CardHeader>
        <CardContent>
          <div className='h-64 bg-gray-100 animate-pulse rounded'></div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className='border-0 shadow-lg'>
      <CardHeader>
        <CardTitle>{editingId ? 'Edit Transaction' : 'Add Transaction'}</CardTitle>
        <CardDescription>
          {editingId
            ? 'Update the transaction details'
            : 'Add a new income or expense'}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className='space-y-4'>
          {/* Type */}
          <div className='space-y-2'>
            <Label htmlFor='type'>Type</Label>
            <Select value={type} onValueChange={setType}>
              <SelectTrigger id='type'>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value='income'>Income</SelectItem>
                <SelectItem value='expense'>Expense</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Category */}
          <div className='space-y-2'>
            <Label htmlFor='category'>Category</Label>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger id='category'>
                <SelectValue placeholder='Select category' />
              </SelectTrigger>
              <SelectContent>
                {CATEGORIES[type].map((cat) => (
                  <SelectItem key={cat} value={cat}>
                    {cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Amount */}
          <div className='space-y-2'>
            <Label htmlFor='amount'>Amount</Label>
            <Input
              id='amount'
              type='number'
              placeholder='0.00'
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              step='0.01'
              min='0'
            />
          </div>

          {/* Description */}
          <div className='space-y-2'>
            <Label htmlFor='description'>Description</Label>
            <Input
              id='description'
              type='text'
              placeholder='Enter description'
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          {/* Date */}
          <div className='space-y-2'>
            <Label htmlFor='date'>Date</Label>
            <Input
              id='date'
              type='date'
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>

          {/* Buttons */}
          <div className='flex gap-2 pt-4'>
            <Button
              type='submit'
              className='flex-1'
            >
              {editingId ? 'Update' : 'Add'} Transaction
            </Button>
            {editingId && (
              <Button type='button' variant='outline' onClick={handleCancel}>
                Cancel
              </Button>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
