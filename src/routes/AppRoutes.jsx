import React from 'react'
import { Route, Routes } from 'react-router-dom'

import Home from '../pages/Home'
import Login from '../pages/Login'
import Cart from '../pages/Cart'
import CourseDetails from '../pages/CourseDetails'

import StudentDashboard from '../pages/student/StudentDashboard'
import TeacherDashboard from '../pages/teacher/TeacherDashboard'

import AdminDashboard from '../pages/admin/AdminDashboard'
import VerificationPanel from '../pages/backend/VerificationPanel'
import ManageTeacher from '../pages/admin/ManageTeacher'

import ProtectRoute from './ProtectRoute'
import RoleRoute from './RoleRoute'

const AppRoutes = () => {
    return (
        <Routes>

            {/* Public Routes */}
            <Route path='/' element={<Home />} />
            <Route path='/login' element={<Login />} />
            <Route path='/cart' element={<Cart/>}/>
            <Route path='/course/:id' element={<CourseDetails/>} />



            {/* Students Routes */}
            <Route path="/student" element={<ProtectRoute>
                <RoleRoute role="student">
                    <StudentDashboard />
                </RoleRoute>
            </ProtectRoute>} />



            {/* Teacher Routes */}
            <Route
            path='/teacher' 
            element={
                <ProtectRoute>
                    <RoleRoute role="teacher">
                        <TeacherDashboard/>
                    </RoleRoute>
                </ProtectRoute>
            }/>



            {/* Backend Team Routes */}
            <Route path='/backend'
            element={
                <ProtectRoute>
                    <RoleRoute role="backend">
                        <VerificationPanel/>
                    </RoleRoute>
                </ProtectRoute>
            }/>



            {/* Admin Routes */}
            <Route
            path='/admin'
            element={
                <ProtectRoute>
                    <RoleRoute role="admin">
                        <AdminDashboard/>
                        <ManageTeacher/>
                    </RoleRoute>
                </ProtectRoute>
            }/>
        </Routes>
    )
}

export default AppRoutes