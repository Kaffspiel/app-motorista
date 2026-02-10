import { useState, useEffect } from 'react';
import { Fuel, Gauge, FileText, Save, AlertCircle, CheckCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Button } from '../components/ui/button';
import { Switch } from '../components/ui/switch';
import { Separator } from '../components/ui/separator';
import { toast } from 'sonner';
import { getCurrentRoute, getVehicleInfo, VehicleInfo as VehicleInfoType } from '../data/mockData';

export default function VehicleInfo() {
  const currentRoute = getCurrentRoute();
  const [vehicleData, setVehicleData] = useState<VehicleInfoType>({
    routeId: currentRoute?.id || '',
  });
  
  useEffect(() => {
    if (currentRoute) {
      const existingData = getVehicleInfo(currentRoute.id);
      if (existingData) {
        setVehicleData(existingData);
      } else {
        setVehicleData({ routeId: currentRoute.id });
      }
    }
  }, [currentRoute]);

  const handleSaveInitial = () => {
    if (!vehicleData.initialKm || !vehicleData.initialFuel) {
      toast.error('Preencha a quilometragem e o combustível inicial');
      return;
    }
    toast.success('Dados iniciais salvos com sucesso!');
  };

  const handleSaveFinal = () => {
    if (!vehicleData.finalKm || !vehicleData.finalFuel) {
      toast.error('Preencha a quilometragem e o combustível final');
      return;
    }
    if (vehicleData.refueled && (!vehicleData.refueledAmount || !vehicleData.refueledCost)) {
      toast.error('Preencha os dados do abastecimento');
      return;
    }
    toast.success('Dados finais salvos com sucesso!');
  };

  if (!currentRoute) {
    return (
      <div className="min-h-screen bg-gray-50">
        <header className="bg-white border-b border-gray-200 px-4 py-4 sticky top-0 z-40">
          <div className="max-w-md mx-auto">
            <h1 className="text-xl">Informações do Veículo</h1>
          </div>
        </header>
        
        <div className="max-w-md mx-auto px-4 py-12 text-center">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <AlertCircle className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg mb-2">Nenhuma rota ativa</h3>
          <p className="text-sm text-gray-600">
            Inicie uma rota para registrar informações do veículo
          </p>
        </div>
      </div>
    );
  }

  const hasInitialData = vehicleData.initialKm && vehicleData.initialFuel;
  const hasFinalData = vehicleData.finalKm && vehicleData.finalFuel;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-4 py-4 sticky top-0 z-40">
        <div className="max-w-md mx-auto">
          <h1 className="text-xl">Informações do Veículo</h1>
          <p className="text-sm text-gray-600">
            {currentRoute.vehicleType} - {currentRoute.vehiclePlate}
          </p>
        </div>
      </header>

      {/* Content */}
      <div className="max-w-md mx-auto px-4 py-6 space-y-4">
        {/* Initial Data Card */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">Dados Iniciais</CardTitle>
              {hasInitialData && (
                <CheckCircle className="w-5 h-5 text-green-600" />
              )}
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="initialKm" className="flex items-center gap-2">
                <Gauge className="w-4 h-4" />
                Quilometragem Inicial (KM)
              </Label>
              <Input
                id="initialKm"
                type="number"
                placeholder="Ex: 45230"
                value={vehicleData.initialKm || ''}
                onChange={(e) => setVehicleData({ ...vehicleData, initialKm: Number(e.target.value) })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="initialFuel" className="flex items-center gap-2">
                <Fuel className="w-4 h-4" />
                Nível de Combustível Inicial (%)
              </Label>
              <Input
                id="initialFuel"
                type="number"
                min="0"
                max="100"
                placeholder="Ex: 95"
                value={vehicleData.initialFuel || ''}
                onChange={(e) => setVehicleData({ ...vehicleData, initialFuel: Number(e.target.value) })}
              />
            </div>

            <Button onClick={handleSaveInitial} className="w-full" size="lg">
              <Save className="w-4 h-4 mr-2" />
              Salvar Dados Iniciais
            </Button>
          </CardContent>
        </Card>

        <Separator />

        {/* Final Data Card */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">Dados Finais</CardTitle>
              {hasFinalData && (
                <CheckCircle className="w-5 h-5 text-green-600" />
              )}
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="finalKm" className="flex items-center gap-2">
                <Gauge className="w-4 h-4" />
                Quilometragem Final (KM)
              </Label>
              <Input
                id="finalKm"
                type="number"
                placeholder="Ex: 45380"
                value={vehicleData.finalKm || ''}
                onChange={(e) => setVehicleData({ ...vehicleData, finalKm: Number(e.target.value) })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="finalFuel" className="flex items-center gap-2">
                <Fuel className="w-4 h-4" />
                Nível de Combustível Final (%)
              </Label>
              <Input
                id="finalFuel"
                type="number"
                min="0"
                max="100"
                placeholder="Ex: 30"
                value={vehicleData.finalFuel || ''}
                onChange={(e) => setVehicleData({ ...vehicleData, finalFuel: Number(e.target.value) })}
              />
            </div>

            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <Label htmlFor="refueled" className="cursor-pointer">
                Precisou abastecer?
              </Label>
              <Switch
                id="refueled"
                checked={vehicleData.refueled || false}
                onCheckedChange={(checked) => setVehicleData({ ...vehicleData, refueled: checked })}
              />
            </div>

            {vehicleData.refueled && (
              <div className="space-y-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="space-y-2">
                  <Label htmlFor="refueledAmount">
                    Quantidade Abastecida (Litros)
                  </Label>
                  <Input
                    id="refueledAmount"
                    type="number"
                    step="0.01"
                    placeholder="Ex: 45.50"
                    value={vehicleData.refueledAmount || ''}
                    onChange={(e) => setVehicleData({ ...vehicleData, refueledAmount: Number(e.target.value) })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="refueledCost">
                    Valor do Abastecimento (R$)
                  </Label>
                  <Input
                    id="refueledCost"
                    type="number"
                    step="0.01"
                    placeholder="Ex: 250.00"
                    value={vehicleData.refueledCost || ''}
                    onChange={(e) => setVehicleData({ ...vehicleData, refueledCost: Number(e.target.value) })}
                  />
                </div>
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="notes" className="flex items-center gap-2">
                <FileText className="w-4 h-4" />
                Observações (opcional)
              </Label>
              <Textarea
                id="notes"
                placeholder="Qualquer informação adicional sobre o veículo..."
                rows={3}
                value={vehicleData.notes || ''}
                onChange={(e) => setVehicleData({ ...vehicleData, notes: e.target.value })}
              />
            </div>

            <Button onClick={handleSaveFinal} className="w-full" size="lg">
              <Save className="w-4 h-4 mr-2" />
              Salvar Dados Finais
            </Button>
          </CardContent>
        </Card>

        {/* Summary */}
        {hasInitialData && hasFinalData && vehicleData.finalKm && vehicleData.initialKm && (
          <Card className="bg-green-50 border-green-200">
            <CardContent className="pt-6">
              <h3 className="font-medium mb-3">Resumo da Rota</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Distância percorrida:</span>
                  <span className="font-medium">{vehicleData.finalKm - vehicleData.initialKm} km</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Combustível consumido:</span>
                  <span className="font-medium">{(vehicleData.initialFuel || 0) - (vehicleData.finalFuel || 0)}%</span>
                </div>
                {vehicleData.refueled && (
                  <>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Abastecido:</span>
                      <span className="font-medium">{vehicleData.refueledAmount}L</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Custo:</span>
                      <span className="font-medium">R$ {vehicleData.refueledCost?.toFixed(2)}</span>
                    </div>
                  </>
                )}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}