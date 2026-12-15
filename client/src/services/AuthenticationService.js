import Api from "@/services/Api";

const AuthenticationService = {
    login(credentials) {
        return Api.post("/login", credentials);
    },
    register(userData) {
        return Api.post("/register", userData);
    }
};

export default AuthenticationService;