import {Routes, Route, Navigate} from 'react-router-dom'
import Login from '../pages/Login'
import Register from '../pages/Register'
import Dashboard from '../pages/Dashboard'
import ProdukList from '../pages/ProdukList'

function MainRoutes() {
    return (
        <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/produk" element={<ProdukList />} />
        </Routes>
    )
}

export default MainRoutes;
