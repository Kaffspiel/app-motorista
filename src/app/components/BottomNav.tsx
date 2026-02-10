import { Link, useLocation } from 'react-router';
import { Truck, FileText, Car } from 'lucide-react';

export default function BottomNav() {
  const location = useLocation();
  
  const isActive = (path: string) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };
  
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-2 z-50">
      <div className="flex items-center justify-around max-w-md mx-auto">
        <Link
          to="/"
          className={`flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-colors ${
            isActive('/') && !isActive('/registro') && !isActive('/veiculo')
              ? 'text-blue-600 bg-blue-50'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          <Truck className="w-6 h-6" />
          <span className="text-xs">Principal</span>
        </Link>
        
        <Link
          to="/registro"
          className={`flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-colors ${
            isActive('/registro')
              ? 'text-blue-600 bg-blue-50'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          <FileText className="w-6 h-6" />
          <span className="text-xs">Registro</span>
        </Link>
        
        <Link
          to="/veiculo"
          className={`flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-colors ${
            isActive('/veiculo')
              ? 'text-blue-600 bg-blue-50'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          <Car className="w-6 h-6" />
          <span className="text-xs">Veículo</span>
        </Link>
      </div>
    </nav>
  );
}