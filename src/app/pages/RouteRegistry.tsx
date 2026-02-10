import { Link } from 'react-router';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { CalendarIcon, ArrowRight, Truck, MapPin, Clock, AlertCircle } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { getCompletedRoutes } from '../data/mockData';

const statusLabels = {
  completed: 'Concluída',
};

const statusColors = {
  completed: 'bg-green-500',
};

export default function RouteRegistry() {
  const completedRoutes = getCompletedRoutes();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-4 py-4 sticky top-0 z-40">
        <div className="max-w-md mx-auto">
          <h1 className="text-xl">Registro de Rotas</h1>
          <p className="text-sm text-gray-600">Histórico de rotas concluídas</p>
        </div>
      </header>

      {/* Content */}
      <div className="max-w-md mx-auto px-4 py-6 space-y-4">
        {completedRoutes.length > 0 ? (
          <>
            <p className="text-sm text-gray-600">
              {completedRoutes.length} {completedRoutes.length === 1 ? 'rota concluída' : 'rotas concluídas'}
            </p>
            {completedRoutes.map((route) => {
              const progress = (route.completedDeliveries / route.totalDeliveries) * 100;
              
              return (
                <Card key={route.id}>
                  <CardContent className="pt-6">
                    <div className="space-y-3">
                      {/* Header */}
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h3 className="font-medium text-lg mb-1">
                            Rota {route.id.split('-')[1]}
                          </h3>
                          <p className="text-sm text-gray-600">
                            {format(new Date(route.date), "EEEE, d 'de' MMMM", { locale: ptBR })}
                          </p>
                        </div>
                        <Badge className={statusColors[route.status]}>
                          {statusLabels[route.status]}
                        </Badge>
                      </div>

                      {/* Info */}
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-sm">
                          <Truck className="w-4 h-4 text-gray-500" />
                          <span className="text-gray-700">
                            {route.vehicleType} - {route.vehiclePlate}
                          </span>
                        </div>
                        
                        <div className="flex items-center gap-2 text-sm">
                          <Clock className="w-4 h-4 text-gray-500" />
                          <span className="text-gray-700">
                            {route.startTime}
                            {route.endTime && ` - ${route.endTime}`}
                          </span>
                        </div>

                        <div className="flex items-center gap-2 text-sm">
                          <MapPin className="w-4 h-4 text-gray-500" />
                          <span className="text-gray-700">
                            {route.completedDeliveries} de {route.totalDeliveries} entregas ({Math.round(progress)}%)
                          </span>
                        </div>
                      </div>

                      {/* Action */}
                      <Button variant="outline" asChild className="w-full">
                        <Link to={`/route/${route.id}`}>
                          Ver Detalhes
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </>
        ) : (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <AlertCircle className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg mb-2">Nenhuma rota concluída</h3>
            <p className="text-sm text-gray-600">
              Suas rotas finalizadas aparecerão aqui
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
