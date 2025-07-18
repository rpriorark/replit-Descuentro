import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Plus, Trash2, Bell, Check, Info, AlertTriangle } from "lucide-react";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";

export default function Alerts() {
  const [newAlert, setNewAlert] = useState({
    productType: "",
    minDiscount: "",
    maxDistance: "",
    priority: "normal",
    dietaryPreferences: [] as string[],
  });

  // Mock user ID - in real app, this would come from auth
  const userId = 3;

  const { data: alerts = [] } = useQuery({
    queryKey: ['/api/alerts/user', userId],
  });

  const { data: notifications = [] } = useQuery({
    queryKey: ['/api/notifications/user', userId],
  });

  const mockAlerts = [
    {
      id: 1,
      productType: "Lácteos",
      minDiscount: 50,
      maxDistance: 1000,
      priority: "high",
      createdAt: "Hace 2 días",
      isActive: true,
    },
    {
      id: 2,
      productType: "Pan Integral",
      minDiscount: 30,
      maxDistance: 500,
      priority: "normal",
      createdAt: "Hace 1 semana",
      isActive: true,
    },
    {
      id: 3,
      productType: "Productos Veganos",
      minDiscount: 25,
      maxDistance: 2000,
      priority: "low",
      createdAt: "Hace 3 días",
      isActive: true,
    },
  ];

  const mockNotifications = [
    {
      id: 1,
      title: "¡Nueva oferta encontrada!",
      message: "Yogur Griego con 60% de descuento en Farmacia Salud",
      type: "success",
      createdAt: "Hace 5 minutos",
      isRead: false,
    },
    {
      id: 2,
      title: "Alerta activada",
      message: "Tu alerta de 'Pan Integral' ha sido activada",
      type: "info",
      createdAt: "Hace 2 horas",
      isRead: false,
    },
    {
      id: 3,
      title: "Oferta expirando",
      message: "La oferta de fresas expira en 2 horas",
      type: "warning",
      createdAt: "Hace 1 hora",
      isRead: false,
    },
  ];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high": return "bg-destructive";
      case "normal": return "bg-warning";
      case "low": return "bg-gray-400";
      default: return "bg-gray-400";
    }
  };

  const getPriorityText = (priority: string) => {
    switch (priority) {
      case "high": return "Alta";
      case "normal": return "Media";
      case "low": return "Baja";
      default: return "Normal";
    }
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "success": return Check;
      case "info": return Info;
      case "warning": return AlertTriangle;
      default: return Bell;
    }
  };

  const getNotificationColor = (type: string) => {
    switch (type) {
      case "success": return "bg-success";
      case "info": return "bg-secondary";
      case "warning": return "bg-warning";
      default: return "bg-primary";
    }
  };

  const handleDietaryPreferenceChange = (preference: string, checked: boolean) => {
    if (checked) {
      setNewAlert(prev => ({
        ...prev,
        dietaryPreferences: [...prev.dietaryPreferences, preference]
      }));
    } else {
      setNewAlert(prev => ({
        ...prev,
        dietaryPreferences: prev.dietaryPreferences.filter(p => p !== preference)
      }));
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-neutral font-poppins mb-4">Gestión de Alertas</h1>
          <p className="text-xl text-gray-600">Configura notificaciones personalizadas para las mejores ofertas</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Alert Configuration */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Plus className="w-5 h-5" />
                  <span>Configurar Nuevas Alertas</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="product-type">Tipo de Producto</Label>
                    <Select value={newAlert.productType} onValueChange={(value) => setNewAlert(prev => ({ ...prev, productType: value }))}>
                      <SelectTrigger>
                        <SelectValue placeholder="Todos los productos" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">Todos los productos</SelectItem>
                        <SelectItem value="fresh">Alimentos frescos</SelectItem>
                        <SelectItem value="dairy">Lácteos</SelectItem>
                        <SelectItem value="bakery">Panadería</SelectItem>
                        <SelectItem value="cosmetics">Cosméticos</SelectItem>
                        <SelectItem value="medicine">Medicamentos</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="min-discount">Descuento Mínimo</Label>
                    <Select value={newAlert.minDiscount} onValueChange={(value) => setNewAlert(prev => ({ ...prev, minDiscount: value }))}>
                      <SelectTrigger>
                        <SelectValue placeholder="Cualquier descuento" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="any">Cualquier descuento</SelectItem>
                        <SelectItem value="30">30% o más</SelectItem>
                        <SelectItem value="50">50% o más</SelectItem>
                        <SelectItem value="70">70% o más</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="max-distance">Distancia Máxima</Label>
                    <Select value={newAlert.maxDistance} onValueChange={(value) => setNewAlert(prev => ({ ...prev, maxDistance: value }))}>
                      <SelectTrigger>
                        <SelectValue placeholder="Cualquier distancia" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="any">Cualquier distancia</SelectItem>
                        <SelectItem value="500">500m</SelectItem>
                        <SelectItem value="1000">1km</SelectItem>
                        <SelectItem value="2000">2km</SelectItem>
                        <SelectItem value="5000">5km</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="priority">Prioridad</Label>
                    <Select value={newAlert.priority} onValueChange={(value) => setNewAlert(prev => ({ ...prev, priority: value }))}>
                      <SelectTrigger>
                        <SelectValue placeholder="Normal" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="low">Baja</SelectItem>
                        <SelectItem value="normal">Normal</SelectItem>
                        <SelectItem value="high">Alta</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div>
                  <Label>Preferencias Dietéticas</Label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-2">
                    {["Vegano", "Sin Gluten", "Sin Lactosa", "Orgánico"].map((preference) => (
                      <div key={preference} className="flex items-center space-x-2">
                        <Checkbox 
                          id={preference}
                          checked={newAlert.dietaryPreferences.includes(preference)}
                          onCheckedChange={(checked) => handleDietaryPreferenceChange(preference, checked as boolean)}
                        />
                        <Label htmlFor={preference} className="text-sm">{preference}</Label>
                      </div>
                    ))}
                  </div>
                </div>
                
                <Button className="w-full bg-primary hover:bg-primary/90">
                  <Plus className="w-4 h-4 mr-2" />
                  Crear Alerta
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Active Alerts */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Bell className="w-5 h-5" />
                  <span>Alertas Activas</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockAlerts.map((alert) => (
                    <div key={alert.id} className="p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-semibold text-neutral">
                          {alert.productType} {alert.minDiscount && `>${alert.minDiscount}% OFF`}
                        </span>
                        <Badge className={`${getPriorityColor(alert.priority)} text-white text-xs`}>
                          {getPriorityText(alert.priority)}
                        </Badge>
                      </div>
                      <div className="text-sm text-gray-600 mb-2">
                        Radio: {alert.maxDistance < 1000 ? `${alert.maxDistance}m` : `${alert.maxDistance/1000}km`}
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-500">
                          Creada {alert.createdAt}
                        </span>
                        <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive/80">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Recent Notifications */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Bell className="w-5 h-5" />
              <span>Notificaciones Recientes</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockNotifications.map((notification) => {
                const Icon = getNotificationIcon(notification.type);
                return (
                  <div key={notification.id} className={`flex items-start space-x-4 p-4 rounded-lg border-l-4 ${notification.type === 'success' ? 'bg-green-50 border-success' : notification.type === 'info' ? 'bg-blue-50 border-secondary' : 'bg-orange-50 border-warning'}`}>
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${getNotificationColor(notification.type)}`}>
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold text-neutral">{notification.title}</div>
                      <div className="text-sm text-gray-600">{notification.message}</div>
                      <div className="text-xs text-gray-500 mt-1">{notification.createdAt}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
