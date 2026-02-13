import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import authService from '../services/authService';
import { UserIcon, EnvelopeIcon } from '@heroicons/react/24/outline';

const Profile = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [editing, setEditing] = useState(false);

  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    defaultValues: {
      nombre: user?.nombre || '',
      email: user?.email || ''
    }
  });

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      await authService.updateProfile(data);
      toast.success('Perfil actualizado exitosamente');
      setEditing(false);
      // Actualizar el usuario en el contexto
      window.location.reload();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Error al actualizar perfil');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    reset({
      nombre: user?.nombre || '',
      email: user?.email || ''
    });
    setEditing(false);
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="card">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900">Mi Perfil</h1>
          <p className="text-gray-600 mt-2">Gestiona tu información personal</p>
        </div>

        <div className="space-y-6">
          {/* Información del usuario */}
          <div className="flex items-center space-x-4 pb-6 border-b border-gray-200">
            <div className="flex-shrink-0">
              <div className="h-20 w-20 bg-primary-100 rounded-full flex items-center justify-center">
                <UserIcon className="h-10 w-10 text-primary-600" />
              </div>
            </div>
            <div>
              <h2 className="text-xl font-semibold text-gray-900">{user?.nombre}</h2>
              <p className="text-gray-600 flex items-center">
                <EnvelopeIcon className="h-4 w-4 mr-1" />
                {user?.email}
              </p>
              <p className="text-sm text-gray-500 mt-1">
                Miembro desde: {new Date(user?.fecha_creacion).toLocaleDateString()}
              </p>
            </div>
          </div>

          {/* Formulario de edición */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label htmlFor="nombre" className="form-label">
                Nombre Completo
              </label>
              <input
                {...register('nombre', { 
                  required: 'El nombre es requerido',
                  minLength: {
                    value: 3,
                    message: 'El nombre debe tener al menos 3 caracteres'
                  }
                })}
                type="text"
                className={`input ${errors.nombre ? 'border-red-500' : ''}`}
                disabled={!editing}
                placeholder="Tu nombre completo"
              />
              {errors.nombre && (
                <p className="mt-1 text-sm text-red-600">{errors.nombre.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="email" className="form-label">
                Correo Electrónico
              </label>
              <input
                {...register('email', { 
                  required: 'El correo es requerido',
                  pattern: {
                    value: /^\S+@\S+$/i,
                    message: 'Correo inválido'
                  }
                })}
                type="email"
                className={`input ${errors.email ? 'border-red-500' : ''}`}
                disabled={!editing}
                placeholder="correo@ejemplo.com"
              />
              {errors.email && (
                <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
              )}
            </div>

            {/* Botones de acción */}
            <div className="flex space-x-3 pt-4">
              {!editing ? (
                <button
                  type="button"
                  onClick={() => setEditing(true)}
                  className="btn btn-primary"
                >
                  Editar Perfil
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={handleCancel}
                    className="btn btn-secondary"
                    disabled={loading}
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={loading}
                  >
                    {loading ? (
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mx-auto"></div>
                    ) : (
                      'Guardar Cambios'
                    )}
                  </button>
                </>
              )}
            </div>
          </form>

          {/* Información adicional */}
          <div className="mt-8 pt-6 border-t border-gray-200">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Información de la Cuenta</h3>
            <div className="bg-gray-50 rounded-lg p-4 space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-600">ID de Usuario:</span>
                <span className="font-mono text-sm">{user?.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Fecha de Registro:</span>
                <span>{new Date(user?.fecha_creacion).toLocaleDateString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Estado:</span>
                <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
                  Activo
                </span>
              </div>
            </div>
          </div>

          {/* Sección de seguridad */}
          <div className="mt-8 pt-6 border-t border-gray-200">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Seguridad</h3>
            <div className="space-y-3">
              <button className="btn btn-secondary w-full text-left">
                Cambiar Contraseña
              </button>
              <button className="btn btn-secondary w-full text-left">
                Configurar Autenticación de Dos Factores
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
