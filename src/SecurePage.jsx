import { useKeycloak } from "@react-keycloak/web";
import LogoutButton from './LogoutButton';

export default function SecurePage() {
    const { keycloak } = useKeycloak();
    return (
        <div className="secure-page">
            <p>Frontend application 1</p>
            <p>You email addres is, {keycloak.tokenParsed.email}</p>
            <p>Your access token (keep it safe!): {keycloak.token}</p>
            <LogoutButton />
        </div>
    );
}