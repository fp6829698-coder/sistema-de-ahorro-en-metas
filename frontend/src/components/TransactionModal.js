import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { 
  ArrowTrendingUpIcon, 
  ArrowTrendingDownIcon,
  XMarkIcon,
  CurrencyDollarIcon 
} from '@heroicons/react/24/outline';

const TransactionModal = ({ 
  isOpen, 
  onClose, 
  goal, 
  transactionType, 
  onSuccess 
}) => {
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const savingsService = require('../services/savingsService').default;
      
      if (transactionType === 'deposit') {
        await savingsService.depositToGoal(goal.id, data);
        toast.success('Depósito realizado exitosamente');
      } else {
        await savingsService.withdrawFromGoal(goal.id, data);
        toast.success('Retiro realizado exitosamente');
      }
      
      reset();
      onSuccess();
      onClose();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Error al realizar transacción');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  const isDeposit = transactionType === 'deposit';
  const canWithdraw = goal.estado === 'completada' && goal.monto_actual > 0;

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
      <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-medium text-gray-900">
            {isDeposit ? 'Depositar Dinero' : 'Retirar Dinero'}
          </h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <XMarkIcon className="h-6 w-6" />
          </button>
        </div>

        <div className="mb-4">
          <div className="bg-gray-50 p-3 rounded-lg">
            <p className="font-medium text-gray-900">{goal.nombre}</p>
            <div className="flex justify-between text-sm text-gray-600 mt-1">
              <span>Actual: ${parseFloat(goal.monto_actual).toFixed(2)}</span>
              <span>Meta: ${parseFloat(goal.monto_objetivo).toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm mt-2">
              <span className="text-gray-600">Estado:</span>
              <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                goal.estado === 'activa' 
                  ? 'bg-green-100 text-green-800'
                  : goal.estado === 'completada'
                  ? 'bg-blue-100 text-blue-800'
                  : 'bg-gray-100 text-gray-800'
              }`}>
                {goal.estado.charAt(0).toUpperCase() + goal.estado.slice(1)}
              </span>
            </div>
          </div>
        </div>

        {!isDeposit && !canWithdraw && (
          <div className="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
            <p className="text-sm text-yellow-800">
              Solo se pueden retirar fondos de metas completadas.
            </p>
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="form-label">Monto ($)</label>
            <input
              {...register('monto', { 
                required: 'El monto es requerido',
                min: { 
                  value: 0.01, 
                  message: 'El monto debe ser mayor a 0' 
                },
                max: isDeposit ? undefined : {
                  value: goal.monto_actual,
                  message: 'No puedes retirar más de lo ahorrado'
                }
              })}
              type="number"
              step="0.01"
              className={`input ${errors.monto ? 'border-red-500' : ''}`}
              placeholder="0.00"
              disabled={!isDeposit && !canWithdraw}
            />
            {errors.monto && (
              <p className="mt-1 text-sm text-red-600">{errors.monto.message}</p>
            )}
          </div>

          <div>
            <label className="form-label">Descripción (opcional)</label>
            <textarea
              {...register('descripcion')}
              className="input"
              rows="3"
              placeholder={isDeposit ? '¿Por qué estás ahorrando?' : '¿Para qué es este retiro?'}
              disabled={!isDeposit && !canWithdraw}
            ></textarea>
          </div>

          <div className="flex space-x-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 btn btn-secondary"
              disabled={loading}
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={loading || (!isDeposit && !canWithdraw)}
              className={`flex-1 btn flex items-center justify-center space-x-2 ${
                isDeposit ? 'btn-primary' : 'btn-danger'
              }`}
            >
              {loading ? (
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              ) : (
                <>
                  {isDeposit ? (
                    <ArrowTrendingUpIcon className="h-5 w-5" />
                  ) : (
                    <ArrowTrendingDownIcon className="h-5 w-5" />
                  )}
                  <span>{isDeposit ? 'Depositar' : 'Retirar'}</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TransactionModal;
