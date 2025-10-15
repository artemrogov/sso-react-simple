import React, { useEffect, useState } from 'react';
import { useKeycloak } from "@react-keycloak/web";

const LogoutButton = () => {
  const { keycloak } = useKeycloak();
  const [authenticated, setAuthenticated] = useState(false); // Хранит состояние аутентификации

  useEffect(() => {
    // Проверяем, авторизован ли пользователь
    const isLoggedIn = keycloak.authenticated;
    setAuthenticated(isLoggedIn);
  }, []); // пустые зависимости означают однократный вызов

  const handleLogout = () => {
    // Метод logout осуществляет выход пользователя
    keycloak.logout();
  };

  return (
    <div>
      {authenticated && (
        <button onClick={handleLogout}>Выйти из SSO keycloak</button>
      )}
    </div>
  );
};

export default LogoutButton;