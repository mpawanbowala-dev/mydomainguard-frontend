import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children }) => {
    const { user, loading } = useAuth();

    // සිස්ටම් එක Token එක හොයනකම් පොඩි වෙලාවක් Loading පෙන්නනවා
    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50">
                <div className="w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    // Token එකක් (user කෙනෙක්) නැත්නම් විතරක් Login එකට හරවලා යවනවා
    if (!user) {
        return <Navigate to="/login" replace />;
    }

    // සේරම හරි නම් Dashboard එක ඇතුළට යන්න දෙනවා
    return children;
};

export default ProtectedRoute;