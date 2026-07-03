import React, { createContext, useState, useEffect, useContext } from 'react';
import { authAPI } from '../services/api';

export const AuthContext = createContext();

// මේ කෑල්ල තමයි කලින් කේතයේ අඩු වෙලා තිබුණේ!
export const useAuth = () => {
    return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (token) {
            setUser({ token });
        }
        setLoading(false);
    }, []);

    const login = async (email, password) => {
        try {
            const data = await authAPI.login(email, password);
            
            const token = data?.token || data?.data?.token || data?.accessToken;
            
            if (token) {
                localStorage.setItem('token', token);
                setUser({ token });
                return { success: true };
            } else {
                return { success: false, message: 'No token received from the server.' };
            }
        } catch (error) {
            return { success: false, message: error.response?.data?.message || 'Login failed' };
        }
    };

    const register = async (name, email, password) => {
        try {
            const data = await authAPI.register(name, email, password);
            
            const token = data?.token || data?.data?.token || data?.accessToken;
            
            if (token) {
                localStorage.setItem('token', token);
                setUser({ token });
                return { success: true };
            } else {
                return { success: false, message: 'No token received from the server.' };
            }
        } catch (error) {
            return { success: false, message: error.response?.data?.message || 'Registration failed' };
        }
    };

    const logout = () => {
        localStorage.removeItem('token');
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, register, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
};