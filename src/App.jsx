import React from "react";
import { ReactKeycloakProvider } from "@react-keycloak/web";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import SecurityGuy from "./SecurityGuy";
import SecurePage from "./SecurePage";
import Keycloak from "keycloak-js";

const keycloak = new Keycloak({
    url: "http://localhost:8484/auth",
    realm: "test-realm",
    clientId: "test-client",
});

function App() {
    return (
        <ReactKeycloakProvider authClient={keycloak}>
            <BrowserRouter>
                <Routes>
                    <Route
                        path="/"
                        element={
                            <SecurityGuy>
                                <SecurePage />
                            </SecurityGuy>
                        }
                    />
                </Routes>
            </BrowserRouter>
        </ReactKeycloakProvider>
    );
}

export default App;