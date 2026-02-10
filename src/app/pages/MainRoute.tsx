import { Link } from 'react-router';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { User, Truck as TruckIcon, Clock, MapPin, AlertCircle } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Progress } from '../components/ui/progress';
import { Badge } from '../components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { getCurrentRoute } from '../data/mockData';

export default function MainRoute() {
  const currentRoute = getCurrentRoute();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-4 py-4 sticky top-0 z-40">
        <div className="flex items-center justify-between max-w-md mx-auto">
          <div>
            <h1 className="text-xl">Rota Atual</h1>
            <p className="text-sm text-gray-600">
              {format(new Date(), "EEEE, d 'de' MMMM", { locale: ptBR })}
            </p>
          </div>
          <button className="p-2 rounded-full hover:bg-gray-100">
            <User className="w-6 h-6 text-gray-700" />
          </button>
        </div>
      </header>

      {/* Content */}
      <div className="max-w-md mx-auto px-4 py-6">
        {currentRoute ? (
          <div className="space-y-4">
            <Card className="w-full border-2 border-blue-500">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-lg">Rota {currentRoute.id.split('-')[1]}</CardTitle>
                    <div className="flex items-center gap-2 mt-1 text-sm text-gray-600">
                      <Clock className="w-4 h-4" />
                      <span>Início: {currentRoute.startTime}</span>
                    </div>
                  </div>
                  <Badge className="bg-blue-500">
                    Em Andamento
                  </Badge>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <TruckIcon className="w-4 h-4 text-gray-500" />
                    <span className="text-gray-700">
                      {currentRoute.vehicleType} - {currentRoute.vehiclePlate}
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-2 text-sm">
                    <MapPin className="w-4 h-4 text-gray-500" />
                    <span className="text-gray-700">
                      {currentRoute.completedDeliveries} de {currentRoute.totalDeliveries} entregas
                    </span>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>Progresso</span>
                    <span>{Math.round((currentRoute.completedDeliveries / currentRoute.totalDeliveries) * 100)}%</span>
                  </div>
                  <Progress value={(currentRoute.completedDeliveries / currentRoute.totalDeliveries) * 100} className="h-2" />
                </div>
                
                <Button asChild className="w-full" size="lg">
                  <Link to={`/route/${currentRoute.id}`}>
                    Ver Entregas
                  </Link>
                </Button>
              </CardContent>
            </Card>

            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-sm text-blue-800">
                💡 <strong>Dica:</strong> Use a aba Veículo para registrar as informações do veículo no início e fim da rota.
              </p>
            </div>
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <AlertCircle className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg mb-2">Nenhuma rota em andamento</h3>
            <p className="text-sm text-gray-600 mb-6">
              Aguarde a atribuição de uma nova rota
            </p>
            <Button asChild variant="outline">
              <Link to="/registro">
                Ver Rotas Anteriores
              </Link>
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
