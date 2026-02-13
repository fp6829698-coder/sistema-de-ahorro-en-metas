import React, { useState, useEffect } from 'react';
import { 
  ArrowTrendingUpIcon, 
  ArrowTrendingDownIcon,
  CalendarIcon 
} from '@heroicons/react/24/outline';
import savingsService from '../services/savingsService';

const TransactionHistory = ({ goalId, goalName }) => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const response = await savingsService.getGoalTransactions(goalId);
        setTransactions(response.data.transactions);
      } catch (error) {
        console.error('Error al cargar transacciones:', error);
      } finally {
        setLoading(false);
      }
    };

    if (goalId) {
      fetchTransactions();
    }
  }, [goalId]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-32">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="mt-6">
      <h3 className="text-lg font-medium text-gray-900 mb-4">
        Historial de Transacciones - {goalName}
      </h3>
      
      {transactions.length === 0 ? (
        <div className="text-center py-8 bg-gray-50 rounded-lg">
          <p className="text-gray-600">No hay transacciones registradas</p>
        </div>
      ) : (
        <div className="bg-white shadow overflow-hidden sm:rounded-md">
          <ul className="divide-y divide-gray-200">
            {transactions.map((transaction) => (
              <li key={transaction.id} className="px-6 py-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`flex-shrink-0 p-2 rounded-full ${
                      transaction.tipo === 'deposito' 
                        ? 'bg-green-100' 
                        : 'bg-red-100'
                    }`}>
                      {transaction.tipo === 'deposito' ? (
                        <ArrowTrendingUpIcon className="h-5 w-5 text-green-600" />
                      ) : (
                        <ArrowTrendingDownIcon className="h-5 w-5 text-red-600" />
                      )}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {transaction.descripcion}
                      </p>
                      <p className="text-sm text-gray-500 flex items-center">
                        <CalendarIcon className="h-4 w-4 mr-1" />
                        {new Date(transaction.fecha_transaccion).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`text-lg font-semibold ${
                      transaction.tipo === 'deposito' 
                        ? 'text-green-600' 
                        : 'text-red-600'
                    }`}>
                      {transaction.tipo === 'deposito' ? '+' : '-'}$
                      {parseFloat(transaction.monto).toFixed(2)}
                    </p>
                    <p className="text-xs text-gray-500">
                      {transaction.tipo === 'deposito' ? 'Depósito' : 'Retiro'}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default TransactionHistory;
