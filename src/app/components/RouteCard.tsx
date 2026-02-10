import { Link } from 'react-router';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Clock, Truck, MapPin, ArrowRight } from 'lucide-react';
import { Route } from '../data/mockData';

interface RouteCardProps {
  route: Route;
}

const statusLabels: Record<string, string> = {
  scheduled: 'Agendada',
  in_progress: 'Em Andamento',
  completed: 'Concluída',
};

const statusColors: Record<string, string> = {
  scheduled: 'bg-yellow-500',
  in_progress: 'bg-blue-500',
  completed: 'bg-green-500',
};

export default function RouteCard({ route }: RouteCardProps) {
  const progress = (route.completedDeliveries / route.totalDeliveries) * 100;
  
  return (
    <Card className="w-full">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-lg">Rota {route.id.split('-')[1]}</CardTitle>
            <div className="flex items-center gap-2 mt-1 text-sm text-gray-600">
              <Clock className="w-4 h-4" />
              <span>Início: {route.startTime}</span>
            </div>
          </div>
          <Badge className={statusColors[route.status]}>
            {statusLabels[route.status]}
          </Badge>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm">
            <Truck className="w-4 h-4 text-gray-500" />
            <span className="text-gray-700">
              {route.vehicleType} - {route.vehiclePlate}
            </span>
          </div>
          
          <div className="flex items-center gap-2 text-sm">
            <MapPin className="w-4 h-4 text-gray-500" />
            <span className="text-gray-700">
              {route.completedDeliveries} de {route.totalDeliveries} entregas
            </span>
          </div>
        </div>
        
        <div className="space-y-2">
          <div className="flex justify-between text-sm text-gray-600">
            <span>Progresso</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>
        
        <Button asChild className="w-full" size="lg">
          <Link to={`/route/${route.id}`}>
            Ver Rota
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}
