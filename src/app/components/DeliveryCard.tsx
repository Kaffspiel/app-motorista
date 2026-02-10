import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { MapPin, Phone, Clock, Package } from 'lucide-react';
import { Delivery, DeliveryStatus } from '../data/mockData';

interface DeliveryCardProps {
  delivery: Delivery;
  isNext?: boolean;
  onMarkDelivered: (delivery: Delivery) => void;
  onReportOccurrence: (delivery: Delivery) => void;
  onNavigate: (delivery: Delivery) => void;
  onCall: (phone: string) => void;
}

const statusLabels: Record<DeliveryStatus, string> = {
  pending: 'Pendente',
  in_progress: 'Em Rota',
  delivered: 'Entregue',
  problem: 'Problema',
};

const statusColors: Record<DeliveryStatus, string> = {
  pending: 'bg-gray-500',
  in_progress: 'bg-blue-500',
  delivered: 'bg-green-500',
  problem: 'bg-red-500',
};

export default function DeliveryCard({
  delivery,
  isNext = false,
  onMarkDelivered,
  onReportOccurrence,
  onNavigate,
  onCall,
}: DeliveryCardProps) {
  return (
    <Card className={`w-full ${isNext ? 'border-2 border-blue-500 shadow-lg' : ''}`}>
      <CardContent className="pt-6">
        {isNext && (
          <div className="mb-4 px-3 py-2 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm text-blue-700 text-center">
              🎯 Próxima entrega
            </p>
          </div>
        )}
        
        <div className="space-y-4">
          {/* Header */}
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <Package className="w-5 h-5 text-gray-500" />
                <span className="text-xs text-gray-500">{delivery.orderNumber}</span>
              </div>
              <h3 className="font-medium text-lg">{delivery.customerName}</h3>
              <div className="flex items-center gap-2 mt-1 text-sm text-gray-600">
                <Clock className="w-4 h-4" />
                <span>Previsto: {delivery.scheduledTime}</span>
              </div>
            </div>
            <Badge className={statusColors[delivery.status]}>
              {statusLabels[delivery.status]}
            </Badge>
          </div>
          
          {/* Address */}
          <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
            <MapPin className="w-5 h-5 text-gray-500 mt-0.5 flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-sm">{delivery.address}</p>
              <p className="text-sm text-gray-600">
                {delivery.city} - CEP {delivery.postalCode}
              </p>
            </div>
          </div>
          
          {/* Notes */}
          {delivery.notes && (
            <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
              <p className="text-sm text-yellow-800">
                <strong>Obs:</strong> {delivery.notes}
              </p>
            </div>
          )}
          
          {/* Occurrence description */}
          {delivery.occurrenceDescription && (
            <div className="p-3 bg-orange-50 border border-orange-200 rounded-lg">
              <p className="text-sm text-orange-800">
                <strong>Ocorrência:</strong> {delivery.occurrenceDescription}
              </p>
            </div>
          )}
          
          {/* Delivered info */}
          {delivery.status === 'delivered' && delivery.deliveredAt && (
            <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
              <p className="text-sm text-green-800">
                <strong>Entregue em:</strong> {new Date(delivery.deliveredAt).toLocaleString('pt-BR')}
              </p>
            </div>
          )}
          
          {/* Actions */}
          {delivery.status !== 'delivered' && (
            <div className="space-y-2">
              <div className="grid grid-cols-2 gap-2">
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => onNavigate(delivery)}
                  className="w-full"
                >
                  <MapPin className="w-4 h-4 mr-2" />
                  Navegar
                </Button>
                
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => onCall(delivery.customerPhone)}
                  className="w-full"
                >
                  <Phone className="w-4 h-4 mr-2" />
                  Ligar
                </Button>
              </div>
              
              {delivery.status !== 'problem' && (
                <div className="grid grid-cols-2 gap-2">
                  <Button
                    size="lg"
                    onClick={() => onMarkDelivered(delivery)}
                    className="w-full bg-green-600 hover:bg-green-700"
                  >
                    Confirmar Entrega
                  </Button>
                  
                  <Button
                    variant="destructive"
                    size="lg"
                    onClick={() => onReportOccurrence(delivery)}
                    className="w-full"
                  >
                    Ocorrência
                  </Button>
                </div>
              )}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}