import { useState } from 'react';
import { useParams, Link } from 'react-router';
import { ArrowLeft, Navigation, CheckCircle } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Progress } from '../components/ui/progress';
import { toast } from 'sonner';
import DeliveryCard from '../components/DeliveryCard';
import MarkDeliveredDialog from '../components/MarkDeliveredDialog';
import OccurrenceDialog from '../components/OccurrenceDialog';
import {
  getRouteById,
  getDeliveriesByRouteId,
  getNextPendingDelivery,
  Delivery,
} from '../data/mockData';

export default function DriverRouteView() {
  const { routeId } = useParams<{ routeId: string }>();
  const [deliveries, setDeliveries] = useState(() => 
    getDeliveriesByRouteId(routeId || '')
  );
  const [selectedDelivery, setSelectedDelivery] = useState<Delivery | null>(null);
  const [markDeliveredOpen, setMarkDeliveredOpen] = useState(false);
  const [occurrenceOpen, setOccurrenceOpen] = useState(false);
  
  const route = getRouteById(routeId || '');
  const nextDelivery = getNextPendingDelivery(routeId || '');
  
  if (!route) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl mb-2">Rota não encontrada</h2>
          <Button asChild>
            <Link to="/">Voltar</Link>
          </Button>
        </div>
      </div>
    );
  }

  const completedCount = deliveries.filter(d => d.status === 'delivered').length;
  const progress = (completedCount / deliveries.length) * 100;

  const handleNavigate = (delivery: Delivery) => {
    const googleMapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${delivery.latitude},${delivery.longitude}`;
    window.open(googleMapsUrl, '_blank');
    toast.success('Abrindo navegação...');
  };

  const handleCall = (phone: string) => {
    window.open(`tel:${phone}`, '_self');
  };

  const handleMarkDelivered = (delivery: Delivery) => {
    setSelectedDelivery(delivery);
    setMarkDeliveredOpen(true);
  };

  const handleOccurrence = (delivery: Delivery) => {
    setSelectedDelivery(delivery);
    setOccurrenceOpen(true);
  };

  const handleConfirmDelivery = (notes: string, photoBase64?: string) => {
    if (!selectedDelivery) return;
    
    setDeliveries(prev =>
      prev.map(d =>
        d.id === selectedDelivery.id
          ? {
              ...d,
              status: 'delivered' as const,
              deliveredAt: new Date().toISOString(),
              notes: notes || d.notes,
              photoUrl: photoBase64 || d.photoUrl,
            }
          : d
      )
    );
    
    setMarkDeliveredOpen(false);
    setSelectedDelivery(null);
    toast.success('Entrega confirmada com sucesso!');
  };

  const handleConfirmOccurrence = (occurrenceType: string, description: string) => {
    if (!selectedDelivery) return;
    
    setDeliveries(prev =>
      prev.map(d =>
        d.id === selectedDelivery.id
          ? {
              ...d,
              status: 'problem' as const,
              occurrenceType,
              occurrenceDescription: `${occurrenceType}: ${description}`,
            }
          : d
      )
    );
    
    setOccurrenceOpen(false);
    setSelectedDelivery(null);
    toast.error('Ocorrência registrada');
  };

  const handleNavigateToNext = () => {
    if (nextDelivery) {
      handleNavigate(nextDelivery);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-4 py-4 sticky top-0 z-40">
        <div className="max-w-md mx-auto">
          <div className="flex items-center gap-3 mb-3">
            <Button variant="ghost" size="icon" asChild>
              <Link to="/">
                <ArrowLeft className="w-5 h-5" />
              </Link>
            </Button>
            <div className="flex-1">
              <h1 className="text-xl">Rota {route.id.split('-')[1]}</h1>
              <p className="text-sm text-gray-600">{route.vehiclePlate}</p>
            </div>
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Progresso</span>
              <span className="font-medium">
                {completedCount} de {deliveries.length} entregas
              </span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="max-w-md mx-auto px-4 py-6 space-y-4">
        {deliveries.map((delivery) => (
          <DeliveryCard
            key={delivery.id}
            delivery={delivery}
            isNext={delivery.id === nextDelivery?.id}
            onMarkDelivered={handleMarkDelivered}
            onReportOccurrence={handleOccurrence}
            onNavigate={handleNavigate}
            onCall={handleCall}
          />
        ))}
        
        {completedCount === deliveries.length && (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-xl mb-2">Rota Concluída!</h3>
            <p className="text-sm text-gray-600 mb-4">
              Todas as entregas foram finalizadas
            </p>
            <Button asChild>
              <Link to="/">Voltar ao Dashboard</Link>
            </Button>
          </div>
        )}
      </div>

      {/* FAB - Navigate to Next */}
      {nextDelivery && (
        <button
          onClick={handleNavigateToNext}
          className="fixed bottom-24 right-4 w-14 h-14 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-lg flex items-center justify-center transition-all active:scale-95 z-50"
        >
          <Navigation className="w-6 h-6" />
        </button>
      )}

      {/* Dialogs */}
      <MarkDeliveredDialog
        open={markDeliveredOpen}
        onOpenChange={setMarkDeliveredOpen}
        onConfirm={handleConfirmDelivery}
        delivery={selectedDelivery}
      />
      
      <OccurrenceDialog
        open={occurrenceOpen}
        onOpenChange={setOccurrenceOpen}
        onConfirm={handleConfirmOccurrence}
        delivery={selectedDelivery}
      />
    </div>
  );
}