import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from './ui/dialog';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Delivery } from '../data/mockData';

interface OccurrenceDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: (occurrenceType: string, description: string) => void;
  delivery: Delivery | null;
}

const occurrenceTypes = [
  { value: 'cliente_ausente', label: 'Cliente Ausente' },
  { value: 'endereco_incorreto', label: 'Endereço Incorreto' },
  { value: 'recusa_recebimento', label: 'Recusa de Recebimento' },
  { value: 'local_inacessivel', label: 'Local Inacessível' },
  { value: 'avaria_produto', label: 'Avaria no Produto' },
  { value: 'outros', label: 'Outros' },
];

export default function OccurrenceDialog({
  open,
  onOpenChange,
  onConfirm,
  delivery,
}: OccurrenceDialogProps) {
  const [occurrenceType, setOccurrenceType] = useState('cliente_ausente');
  const [description, setDescription] = useState('');

  const handleConfirm = () => {
    const selectedOccurrence = occurrenceTypes.find(p => p.value === occurrenceType);
    onConfirm(selectedOccurrence?.label || occurrenceType, description);
    setOccurrenceType('cliente_ausente');
    setDescription('');
  };

  const handleCancel = () => {
    setOccurrenceType('cliente_ausente');
    setDescription('');
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md w-[calc(100vw-2rem)]">
        <DialogHeader>
          <DialogTitle>Registrar Ocorrência</DialogTitle>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {delivery && (
            <div className="p-3 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-600 mb-1">{delivery.orderNumber}</p>
              <p className="font-medium">{delivery.customerName}</p>
              <p className="text-sm text-gray-600">{delivery.address}</p>
            </div>
          )}

          <div className="space-y-3">
            <Label>Tipo de Ocorrência</Label>
            <RadioGroup value={occurrenceType} onValueChange={setOccurrenceType}>
              {occurrenceTypes.map((type) => (
                <div key={type.value} className="flex items-center space-x-2">
                  <RadioGroupItem value={type.value} id={type.value} />
                  <Label htmlFor={type.value} className="font-normal cursor-pointer">
                    {type.label}
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Descrição</Label>
            <Textarea
              id="description"
              placeholder="Descreva a ocorrência em detalhes..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
              required
            />
          </div>
        </div>

        <DialogFooter className="flex-col sm:flex-col gap-2">
          <Button
            onClick={handleConfirm}
            variant="destructive"
            className="w-full"
            size="lg"
            disabled={!description.trim()}
          >
            Confirmar Ocorrência
          </Button>
          <Button
            variant="outline"
            onClick={handleCancel}
            className="w-full"
            size="lg"
          >
            Cancelar
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
