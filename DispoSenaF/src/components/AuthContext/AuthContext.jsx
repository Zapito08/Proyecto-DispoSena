import React, { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [usuario, setUsuario] = useState(null);
  const [token, setToken] = useState(null);

  useEffect(() => {
    // Al cargar la aplicación, intenta recuperar el token y el usuario desde sessionStorage.
    const storedToken = sessionStorage.getItem('token');
    const storedUser = sessionStorage.getItem('usuario');

    if (storedToken && storedUser) {
      setToken(storedToken);
      setUsuario(JSON.parse(storedUser));
    }
  }, []);

  const login = (newToken, usuarioLogueado) => {
    // Guarda el token y el objeto completo del usuario (incluyendo 'documento', 'nombre', 'Rol', etc.) en sessionStorage.
    sessionStorage.setItem('token', newToken);
    sessionStorage.setItem('usuario', JSON.stringify(usuarioLogueado));    
    // Actualiza el estado de React.
    setToken(newToken);
    setUsuario(usuarioLogueado);
  };

  const logout = () => {
    // Elimina el token y el usuario de sessionStorage.
    sessionStorage.removeItem('token');
    sessionStorage.removeItem('usuario');

    // Limpia el estado de React.
    setToken(null);
    setUsuario(null);
  };

  return (
    <AuthContext.Provider value={{ usuario, token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};