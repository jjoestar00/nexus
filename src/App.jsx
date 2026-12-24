import {BrowserRouter,Routes,Route,Navigate} from 'react-router-dom';import {MotionConfig} from 'framer-motion';
import {LangProvider} from './lib/i18n';import {AuthProvider} from './contexts/AuthContext';import Layout from './layouts/Layout';import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';import Login from './pages/Login';import Register from './pages/Register';import ForgotPassword from './pages/ForgotPassword';import ResetPassword from './pages/ResetPassword';import Dashboard from './pages/Dashboard';
export default function App(){return <MotionConfig reducedMotion="user"><LangProvider><AuthProvider><BrowserRouter><Routes><Route element={<Layout/>}>
 <Route path="/" element={<Home/>}/><Route path="/login" element={<Login/>}/><Route path="/register" element={<Register/>}/><Route path="/forgot-password" element={<ForgotPassword/>}/><Route path="/reset-password" element={<ResetPassword/>}/>
 <Route path="/dashboard" element={<ProtectedRoute><Dashboard/></ProtectedRoute>}/><Route path="*" element={<Navigate to="/" replace/>}/>
</Route></Routes></BrowserRouter></AuthProvider></LangProvider></MotionConfig>;}
