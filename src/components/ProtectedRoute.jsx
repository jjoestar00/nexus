import {useLang} from '../lib/i18n';
import {Navigate} from 'react-router-dom';import {useAuth} from '../contexts/AuthContext';
export default function ProtectedRoute({children}){const {t}=useLang();const {session,loading}=useAuth();
 if(loading)return <p role="status" className="min-h-[80vh] text-center pt-24">{t('Loading your account…')}</p>;
 return session?children:<Navigate to="/login" replace/>;}
