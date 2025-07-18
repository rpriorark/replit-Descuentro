import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Bell, Store, MapPin } from "lucide-react";

interface DealCardProps {
  product: {
    id: number;
    name: string;
    originalPrice: string;
    currentPrice: string;
    discountPercentage: number;
    expiryDate: string;
    imageUrl?: string;
  };
  supplier: {
    businessName: string;
    distance: string;
  };
  onCreateAlert?: () => void;
}

export function DealCard({ product, supplier, onCreateAlert }: DealCardProps) {
  const getDiscountColor = (discount: number) => {
    if (discount >= 70) return "bg-destructive";
    if (discount >= 50) return "bg-warning";
    return "bg-success";
  };

  const getExpiryText = (expiryDate: string) => {
    const days = Math.ceil((new Date(expiryDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
    if (days === 0) return "Expira hoy";
    if (days === 1) return "Expira mañana";
    return `Expira en ${days} días`;
  };

  return (
    <Card className="overflow-hidden hover:shadow-xl transition-shadow">
      <div className="w-full h-48 bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
        {product.imageUrl ? (
          <img 
            src={product.imageUrl} 
            alt={product.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="text-gray-500 text-center">
            <Store className="w-12 h-12 mx-auto mb-2" />
            <span className="text-sm">{product.name}</span>
          </div>
        )}
      </div>
      
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-3">
          <Badge className={`${getDiscountColor(product.discountPercentage)} text-white font-semibold`}>
            {product.discountPercentage}% OFF
          </Badge>
          <span className="text-sm text-gray-500">{getExpiryText(product.expiryDate)}</span>
        </div>
        
        <h3 className="text-lg font-bold text-neutral mb-2">{product.name}</h3>
        
        <div className="flex items-center space-x-2 mb-3">
          <span className="text-2xl font-bold text-primary">€{product.currentPrice}</span>
          <span className="text-lg text-gray-500 line-through">€{product.originalPrice}</span>
        </div>
        
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <Store className="w-4 h-4 text-gray-500" />
            <span className="text-sm text-gray-600">{supplier.businessName}</span>
          </div>
          <div className="flex items-center space-x-1">
            <MapPin className="w-4 h-4 text-secondary" />
            <span className="text-sm text-secondary font-semibold">{supplier.distance}</span>
          </div>
        </div>
        
        <Button 
          onClick={onCreateAlert}
          className="w-full bg-primary hover:bg-primary/90 text-white font-semibold"
        >
          <Bell className="w-4 h-4 mr-2" />
          Crear Alerta
        </Button>
      </CardContent>
    </Card>
  );
}
