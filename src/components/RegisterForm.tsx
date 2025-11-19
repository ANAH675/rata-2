import { useState, useEffect } from 'react';

type Props = {
  onRegisterSuccess: (user: any) => void;
};

export default function RegisterForm({ onRegisterSuccess }: Props) {
  const [nombre, setNombre] = useState('');
  const [usuario, setUsuario] = useState('');
  const [email, setEmail] = useState('');
  const [contraseña, setContraseña] = useState('');
  const [mostrarContraseña, setMostrarContraseña] = useState(false);
  const [error, setError] = useState('');
  const [shakeError, setShakeError] = useState(false);

  const handleRegister = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nombre, usuario, email, contraseña }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Error al registrar');
        triggerShake();
        return;
      }

      const loginRes = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ usuario, contraseña }),
      });

      const loginData = await loginRes.json();

      if (!loginRes.ok) {
        setError(loginData.error || 'Error al iniciar sesión después de registrar');
        triggerShake();
        return;
      }

      localStorage.setItem('user', JSON.stringify(loginData.user));
      onRegisterSuccess(loginData.user);
    } catch (err) {
      setError('Error al conectar con el servidor');
      triggerShake();
    }
  };

  const triggerShake = () => {
    setShakeError(true);
  };

  useEffect(() => {
    if (shakeError) {
      const timer = setTimeout(() => setShakeError(false), 500);
      return () => clearTimeout(timer);
    }
  }, [shakeError]);

  const toggleMostrarContraseña = () => {
    setMostrarContraseña(prev => !prev);
  };

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-6 text-center text-pink-600">Registro 💖</h2>

      <input
        type="text"
        placeholder="Nombre"
        value={nombre}
        onChange={e => setNombre(e.target.value)}
        className="w-full mb-4 px-4 py-2 border border-pink-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400 transition"
      />

      <input
        type="text"
        placeholder="Usuario"
        value={usuario}
        onChange={e => setUsuario(e.target.value)}
        className="w-full mb-4 px-4 py-2 border border-pink-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400 transition"
      />

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={e => setEmail(e.target.value)}
        className="w-full mb-4 px-4 py-2 border border-pink-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400 transition"
      />

      <div className="relative w-full mb-6">
        <input
          type={mostrarContraseña ? 'text' : 'password'}
          placeholder="Contraseña"
          value={contraseña}
          onChange={e => setContraseña(e.target.value)}
          className="w-full px-4 py-2 border border-pink-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400 pr-10 transition"
        />
        <button
          type="button"
          onClick={toggleMostrarContraseña}
          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-pink-500 hover:text-pink-700 focus:outline-none transition"
          aria-label={mostrarContraseña ? 'Ocultar contraseña' : 'Mostrar contraseña'}
        >
          <i className={`fas ${mostrarContraseña ? 'fa-eye-slash' : 'fa-eye'}`}></i>
        </button>
      </div>

      <button
        onClick={handleRegister}
        className="w-full bg-pink-500 hover:bg-pink-600 text-white py-2 rounded-lg font-semibold transition flex justify-center items-center shadow-md"
      >
        <i className="fas fa-user-plus mr-2"></i> Registrarse
      </button>

      {error && (
        <p
          className={`mt-4 text-center text-red-600 font-medium ${
            shakeError ? 'animate-shake' : ''
          }`}
          role="alert"
        >
          {error}
        </p>
      )}
    </div>
  );
}
