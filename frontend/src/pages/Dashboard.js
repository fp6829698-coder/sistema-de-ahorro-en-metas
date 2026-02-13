import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import savingsService from '../services/savingsService';
import { BanknotesIcon, PlusIcon, ArrowTrendingUpIcon } from '@heroicons/react/24/outline';

const Dashboard = () => {
  const { user } = useAuth();
  const [goals, setGoals] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGoals = async () => {
      try {
        const response = await savingsService.getAllGoals();
        setGoals(response.data.goals);
      } catch (error) {
        console.error('Error al cargar metas:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchGoals();
  }, []);

  const totalSaved = goals.reduce((sum, goal) => sum + parseFloat(goal.monto_actual), 0);
  const totalTarget = goals.reduce((sum, goal) => sum + parseFloat(goal.monto_objetivo), 0);
  const progressPercentage = totalTarget > 0 ? (totalSaved / totalTarget) * 100 : 0;

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          ¡Hola, {user?.nombre}! 👋
        </h1>
        <p className="text-gray-600 mt-2">
          Aquí está el resumen de tus metas de ahorro
        </p>
      </div>

      {/* Estadísticas principales */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="card bg-gradient-to-r from-blue-500 to-blue-600 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100">Total Ahorrado</p>
              <p className="text-2xl font-bold">${totalSaved.toFixed(2)}</p>
            </div>
            <BanknotesIcon className="h-8 w-8 text-blue-200" />
          </div>
        </div>

        <div className="card bg-gradient-to-r from-green-500 to-green-600 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100">Meta Total</p>
              <p className="text-2xl font-bold">${totalTarget.toFixed(2)}</p>
            </div>
            <ArrowTrendingUpIcon className="h-8 w-8 text-green-200" />
          </div>
        </div>

        <div className="card bg-gradient-to-r from-purple-500 to-purple-600 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-100">Progreso General</p>
              <p className="text-2xl font-bold">{progressPercentage.toFixed(1)}%</p>
            </div>
            <div className="w-16 h-16">
              <svg className="transform -rotate-90 w-16 h-16">
                <circle
                  cx="32"
                  cy="32"
                  r="28"
                  stroke="rgba(255,255,255,0.3)"
                  strokeWidth="8"
                  fill="none"
                />
                <circle
                  cx="32"
                  cy="32"
                  r="28"
                  stroke="white"
                  strokeWidth="8"
                  fill="none"
                  strokeDasharray={`${(progressPercentage / 100) * 176} 176`}
                />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Acciones rápidas */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-gray-900">Metas de Ahorro</h2>
        <Link
          to="/savings"
          className="btn btn-primary flex items-center space-x-2"
        >
          <PlusIcon className="h-5 w-5" />
          <span>Nueva Meta</span>
        </Link>
      </div>

      {/* Lista de metas */}
      {goals.length === 0 ? (
        <div className="card text-center py-12">
          <BanknotesIcon className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            No tienes metas de ahorro aún
          </h3>
          <p className="text-gray-600 mb-4">
            ¡Comienza a crear tu primera meta de ahorro para alcanzar tus sueños!
          </p>
          <Link to="/savings" className="btn btn-primary">
            Crear Primera Meta
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {goals.slice(0, 6).map((goal) => {
            const goalProgress = (parseFloat(goal.monto_actual) / parseFloat(goal.monto_objetivo)) * 100;
            
            return (
              <div key={goal.id} className="card hover:shadow-lg transition-shadow">
                <div className="mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">{goal.nombre}</h3>
                  {goal.descripcion && (
                    <p className="text-sm text-gray-600 mt-1">{goal.descripcion}</p>
                  )}
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Progreso:</span>
                    <span className="font-medium">{goalProgress.toFixed(1)}%</span>
                  </div>
                  
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${Math.min(goalProgress, 100)}%` }}
                    ></div>
                  </div>
                  
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Ahorrado:</span>
                    <span className="font-medium">${parseFloat(goal.monto_actual).toFixed(2)}</span>
                  </div>
                  
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Meta:</span>
                    <span className="font-medium">${parseFloat(goal.monto_objetivo).toFixed(2)}</span>
                  </div>
                </div>
                
                <div className="mt-4 pt-4 border-t border-gray-200">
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
            );
          })}
        </div>
      )}

      {goals.length > 6 && (
        <div className="text-center mt-6">
          <Link to="/savings" className="btn btn-secondary">
            Ver Todas las Metas
          </Link>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
