import { useState, useEffect } from 'react';

type Props = {
  onLoginSuccess: (user: any) => void;
};

export default function LoginForm({ onLoginSuccess }: Props) {
  const [usuario, setUsuario] = useState('');
  const [contraseña, setContraseña] = useState('');
  const [mostrarContraseña, setMostrarContraseña] = useState(false);
  const [error, setError] = useState('');
  const [shake, setShake] = useState(false);

  useEffect(() => {
    if (error) {
      setShake(true);
      const timeout = setTimeout(() => setShake(false), 500);
      return () => clearTimeout(timeout);
    }
  }, [error]);

  const handleLogin = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ usuario, contraseña }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Error de autenticación');
        return;
      }

      localStorage.setItem(
        'user',
        JSON.stringify({
          ...data.user,
          token: data.token,
        })
      );

      onLoginSuccess({
        ...data.user,
        token: data.token,
      });
    } catch (err) {
      setError('Error al conectar con el servidor');
    }
  };

  const toggleMostrarContraseña = () => {
    setMostrarContraseña((prev) => !prev);
  };

  return (
    <div className={`max-w-md mx-auto p-6 bg-pink-50 rounded-3xl shadow-lg border border-pink-300
      ${shake ? 'animate-shake' : ''} 
      transition-all duration-300`}>
      <h2 className="text-3xl font-bold mb-6 text-center text-pink-700">Iniciar Sesión</h2>

      <input
        type="text"
        placeholder="Usuario"
        value={usuario}
        onChange={(e) => setUsuario(e.target.value)}
        className="w-full mb-5 px-5 py-3 rounded-xl border border-pink-300
          focus:outline-none focus:ring-4 focus:ring-pink-400 focus:scale-105
          transition transform duration-300 placeholder-pink-400 text-pink-700 font-semibold"
      />

      <div className="relative w-full mb-6">
        <input
          type={mostrarContraseña ? 'text' : 'password'}
          placeholder="Contraseña"
          value={contraseña}
          onChange={(e) => setContraseña(e.target.value)}
          className="w-full px-5 py-3 rounded-xl border border-pink-300
            focus:outline-none focus:ring-4 focus:ring-pink-400 focus:scale-105
            transition transform duration-300 pr-12 placeholder-pink-400 text-pink-700 font-semibold"
        />
        <button
          type="button"
          onClick={toggleMostrarContraseña}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 text-pink-500
            hover:text-pink-700 focus:outline-none
            transition-colors duration-300 ease-in-out
            text-lg"
          aria-label={mostrarContraseña ? 'Ocultar contraseña' : 'Mostrar contraseña'}
        >
          <i className={`fas ${mostrarContraseña ? 'fa-eye-slash' : 'fa-eye'} 
            transition-transform duration-300 hover:scale-125`}></i>
        </button>
      </div>

      <button
        onClick={handleLogin}
        className="w-full bg-pink-500 hover:bg-pink-600 active:scale-95
          text-white py-3 rounded-xl font-bold flex justify-center items-center
          shadow-md transition transform duration-150 ease-in-out"
        aria-label="Iniciar sesión"
      >
        <i className="fas fa-sign-in-alt mr-3 text-lg transition-transform duration-300 hover:scale-125"></i>
        Iniciar sesión
      </button>

      {error && (
        <p className="mt-5 text-center text-red-600 font-semibold select-none">
          {error}
        </p>
      )}

    </div>
  );
}
