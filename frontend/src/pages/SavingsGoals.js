import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import savingsService from '../services/savingsService';
import { 
  PlusIcon, 
  PencilIcon, 
  TrashIcon, 
  XMarkIcon,
  BanknotesIcon,
  CalendarIcon,
  CheckCircleIcon,
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon
} from '@heroicons/react/24/outline';
import TransactionModal from '../components/TransactionModal';
import TransactionHistory from '../components/TransactionHistory';

const SavingsGoals = () => {
  const [goals, setGoals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingGoal, setEditingGoal] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [showTransactionModal, setShowTransactionModal] = useState(false);
  const [selectedGoal, setSelectedGoal] = useState(null);
  const [transactionType, setTransactionType] = useState('deposit');
  const [showTransactions, setShowTransactions] = useState(null);

  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  useEffect(() => {
    fetchGoals();
  }, []);

  const fetchGoals = async () => {
    try {
      const response = await savingsService.getAllGoals();
      setGoals(response.data.goals);
    } catch (error) {
      toast.error('Error al cargar metas de ahorro');
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = async (data) => {
    setSubmitting(true);
    try {
      if (editingGoal) {
        await savingsService.updateGoal(editingGoal.id, data);
        toast.success('Meta actualizada exitosamente');
      } else {
        await savingsService.createGoal(data);
        toast.success('Meta creada exitosamente');
      }
      
      setShowModal(false);
      setEditingGoal(null);
      reset();
      fetchGoals();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Error al guardar meta');
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (goal) => {
    setEditingGoal(goal);
    reset({
      nombre: goal.nombre,
      descripcion: goal.descripcion,
      monto_objetivo: goal.monto_objetivo,
      fecha_objetivo: goal.fecha_objetivo.split('T')[0]
    });
    setShowModal(true);
  };

  const handleDelete = async (goalId) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar esta meta?')) {
      try {
        await savingsService.deleteGoal(goalId);
        toast.success('Meta eliminada exitosamente');
        fetchGoals();
      } catch (error) {
        toast.error('Error al eliminar meta');
      }
    }
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingGoal(null);
    reset();
  };

  const handleDeposit = (goal) => {
    setSelectedGoal(goal);
    setTransactionType('deposit');
    setShowTransactionModal(true);
  };

  const handleWithdraw = (goal) => {
    setSelectedGoal(goal);
    setTransactionType('withdraw');
    setShowTransactionModal(true);
  };

  const closeTransactionModal = () => {
    setShowTransactionModal(false);
    setSelectedGoal(null);
  };

  const onTransactionSuccess = () => {
    fetchGoals();
  };

  const toggleTransactions = (goalId, goalName) => {
    if (showTransactions === goalId) {
      setShowTransactions(null);
    } else {
      setShowTransactions(goalId);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Metas de Ahorro</h1>
        <button
          onClick={() => setShowModal(true)}
          className="btn btn-primary flex items-center space-x-2"
        >
          <PlusIcon className="h-5 w-5" />
          <span>Nueva Meta</span>
        </button>
      </div>

      {goals.length === 0 ? (
        <div className="card text-center py-12">
          <BanknotesIcon className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            No tienes metas de ahorro aún
          </h3>
          <p className="text-gray-600 mb-4">
            ¡Comienza a crear tu primera meta de ahorro para alcanzar tus sueños!
          </p>
          <button
            onClick={() => setShowModal(true)}
            className="btn btn-primary"
          >
            Crear Primera Meta
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {goals.map((goal) => {
            const progress = (parseFloat(goal.monto_actual) / parseFloat(goal.monto_objetivo)) * 100;
            const isCompleted = progress >= 100;
            
            return (
              <div key={goal.id} className={`card hover:shadow-lg transition-shadow ${isCompleted ? 'border-green-200 border-2' : ''}`}>
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                      {goal.nombre}
                      {isCompleted && <CheckCircleIcon className="h-5 w-5 text-green-500 ml-2" />}
                    </h3>
                    {goal.descripcion && (
                      <p className="text-sm text-gray-600 mt-1">{goal.descripcion}</p>
                    )}
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleEdit(goal)}
                      className="text-blue-600 hover:text-blue-800"
                    >
                      <PencilIcon className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(goal.id)}
                      className="text-red-600 hover:text-red-800"
                    >
                      <TrashIcon className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-600">Progreso:</span>
                      <span className="font-medium">{progress.toFixed(1)}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full transition-all duration-300 ${
                          isCompleted ? 'bg-green-500' : 'bg-primary-600'
                        }`}
                        style={{ width: `${Math.min(progress, 100)}%` }}
                      ></div>
                    </div>
                  </div>
                  
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Ahorrado:</span>
                    <span className="font-medium">${parseFloat(goal.monto_actual).toFixed(2)}</span>
                  </div>
                  
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Meta:</span>
                    <span className="font-medium">${parseFloat(goal.monto_objetivo).toFixed(2)}</span>
                  </div>
                  
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600 flex items-center">
                      <CalendarIcon className="h-4 w-4 mr-1" />
                      Fecha límite:
                    </span>
                    <span className="font-medium">
                      {new Date(goal.fecha_objetivo).toLocaleDateString()}
                    </span>
                  </div>
                </div>
                
                <div className="mt-4 pt-4 border-t border-gray-200 space-y-3">
                  <div className="flex justify-between items-center">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      goal.estado === 'activa' 
                        ? 'bg-green-100 text-green-800'
                        : goal.estado === 'completada'
                        ? 'bg-blue-100 text-blue-800'
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                      {goal.estado.charAt(0).toUpperCase() + goal.estado.slice(1)}
                    </span>
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleDeposit(goal)}
                        className="btn btn-primary text-xs py-1 px-2 flex items-center space-x-1"
                        disabled={goal.estado !== 'activa'}
                      >
                        <ArrowTrendingUpIcon className="h-3 w-3" />
                        <span>Depositar</span>
                      </button>
                      <button
                        onClick={() => handleWithdraw(goal)}
                        className="btn btn-danger text-xs py-1 px-2 flex items-center space-x-1"
                        disabled={goal.estado !== 'completada' || goal.monto_actual <= 0}
                      >
                        <ArrowTrendingDownIcon className="h-3 w-3" />
                        <span>Retirar</span>
                      </button>
                      <button
                        onClick={() => toggleTransactions(goal.id, goal.nombre)}
                        className="btn btn-secondary text-xs py-1 px-2"
                      >
                        Historial
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-medium text-gray-900">
                {editingGoal ? 'Editar Meta' : 'Nueva Meta de Ahorro'}
              </h3>
              <button
                onClick={closeModal}
                className="text-gray-400 hover:text-gray-600"
              >
                <XMarkIcon className="h-6 w-6" />
              </button>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <label className="form-label">Nombre de la Meta</label>
                <input
                  {...register('nombre', { required: 'El nombre es requerido' })}
                  type="text"
                  className={`input ${errors.nombre ? 'border-red-500' : ''}`}
                  placeholder="Ej: Vacación en la playa"
                />
                {errors.nombre && (
                  <p className="mt-1 text-sm text-red-600">{errors.nombre.message}</p>
                )}
              </div>

              <div>
                <label className="form-label">Descripción (opcional)</label>
                <textarea
                  {...register('descripcion')}
                  className="input"
                  rows="3"
                  placeholder="Describe tu meta de ahorro..."
                ></textarea>
              </div>

              <div>
                <label className="form-label">Monto Objetivo ($)</label>
                <input
                  {...register('monto_objetivo', { 
                    required: 'El monto es requerido',
                    min: { value: 1, message: 'El monto debe ser mayor a 0' }
                  })}
                  type="number"
                  step="0.01"
                  className={`input ${errors.monto_objetivo ? 'border-red-500' : ''}`}
                  placeholder="5000.00"
                />
                {errors.monto_objetivo && (
                  <p className="mt-1 text-sm text-red-600">{errors.monto_objetivo.message}</p>
                )}
              </div>

              <div>
                <label className="form-label">Fecha Objetivo</label>
                <input
                  {...register('fecha_objetivo', { required: 'La fecha es requerida' })}
                  type="date"
                  className={`input ${errors.fecha_objetivo ? 'border-red-500' : ''}`}
                />
                {errors.fecha_objetivo && (
                  <p className="mt-1 text-sm text-red-600">{errors.fecha_objetivo.message}</p>
                )}
              </div>

              <div className="flex space-x-3 pt-4">
                <button
                  type="button"
                  onClick={closeModal}
                  className="flex-1 btn btn-secondary"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex-1 btn btn-primary"
                >
                  {submitting ? (
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mx-auto"></div>
                  ) : (
                    editingGoal ? 'Actualizar' : 'Crear'
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal de transacciones */}
      <TransactionModal
        isOpen={showTransactionModal}
        onClose={closeTransactionModal}
        goal={selectedGoal}
        transactionType={transactionType}
        onSuccess={onTransactionSuccess}
      />

      {/* Historial de transacciones */}
      {showTransactions && (
        <div className="mt-6">
          <TransactionHistory 
            goalId={showTransactions} 
            goalName={goals.find(g => g.id === showTransactions)?.nombre} 
          />
        </div>
      )}
    </div>
  );
};

export default SavingsGoals;
