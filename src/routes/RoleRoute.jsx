import React from 'react'
import { Navigate } from 'react-router-dom'

export default function RoleRoute({role, children}){
    const user = JSON.parse(localStorage.getItem("user"));

    if(user?.role !== role){
        return <Navigate to="/" />;
    }

    return children;
}