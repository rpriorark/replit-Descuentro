import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { StatsCard } from "@/components/stats-card";
import { AnalyticsChart } from "@/components/charts/analytics-chart";
import { User, PiggyBank, ShoppingCart, Bell, Settings, MapPin, Shield, Eye, Apple, Pizza, Croissant } from "lucide-react";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";

export default function Profile() {
  const [preferences, setPreferences] = useState({
    dietary: ["vegano", "sin_lactosa"],
    notifications: {
      newOffers: true,
      personalizedAlerts: true,
      purchaseReminders: false,
      weeklyReport: true,
    },
    privacy: {
      shareLocation: true,
      profileVisible: false,
      analyticsOptIn: true,
    }
  });

  // Mock user ID - in real app, this would come from auth
  const userId = 3;

  const { data: userAnalytics } = useQuery({
    queryKey: ['/api/analytics/user', userId],
  });

  const { data: user } = useQuery({
    queryKey: ['/api/users', userId],
  });

  const mockUser = {
    id: 3,
    username: "maria",
    email: "maria@example.com",
    totalSavings: "156.80",
    memberSince: "Enero 2024",
    level: "Oro",
    points: 2340,
  };

  const mockAnalytics = {
    totalSavings: 156.80,
    totalPurchases: 89,
    avgSavings: 19.60,
    monthlySavings: [
      { month: 'Jul', savings: 23.50 },
      { month: 'Aug', savings: 31.20 },
      { month: 'Sep', savings: 28.90 },
      { month: 'Oct', savings: 35.40 },
      { month: 'Nov', savings: 42.10 },
      { month: 'Dec', savings: 38.70 },
    ],
  };

  const recentPurchases = [
    {
      id: 1,
      productName: "Manzanas Rojas 1kg",
      supplier: "Supermercado López",
      paidPrice: "2.99",
      savings: "1.50",
      date: "Ayer",
      icon: Apple,
    },
    {
      id: 2,
      productName: "Queso Manchego",
      supplier: "Farmacia Salud",
      paidPrice: "4.50",
      savings: "3.00",
      date: "Hace 2 días",
      icon: Pizza,
    },
    {
      id: 3,
      productName: "Pan Integral",
      supplier: "Panadería Central",
      paidPrice: "2.25",
      savings: "2.25",
      date: "Hace 3 días",
      icon: Croissant,
    },
  ];

  const handleDietaryChange = (preference: string, checked: boolean) => {
    setPreferences(prev => ({
      ...prev,
      dietary: checked 
        ? [...prev.dietary, preference]
        : prev.dietary.filter(p => p !== preference)
    }));
  };

  const handleNotificationChange = (setting: string, checked: boolean) => {
    setPreferences(prev => ({
      ...prev,
      notifications: {
        ...prev.notifications,
        [setting]: checked
      }
    }));
  };

  const handlePrivacyChange = (setting: string, checked: boolean) => {
    setPreferences(prev => ({
      ...prev,
      privacy: {
        ...prev.privacy,
        [setting]: checked
      }
    }));
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-neutral font-poppins mb-4">Perfil de Usuario</h1>
          <p className="text-xl text-gray-600">Gestiona tu información personal y preferencias</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Information */}
          <div className="lg:col-span-1">
            <Card>
              <CardContent className="p-6">
                <div className="text-center mb-6">
                  <div className="w-24 h-24 gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-white text-3xl font-bold">MG</span>
                  </div>
                  <h3 className="text-xl font-bold text-neutral">María González</h3>
                  <p className="text-gray-600">Usuario desde {mockUser.memberSince}</p>
                  <div className="mt-4">
                    <span className="bg-accent text-white px-4 py-2 rounded-full text-sm font-semibold">
                      Nivel {mockUser.level}
                    </span>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Ahorros Totales</span>
                    <span className="font-bold text-primary">€{mockUser.totalSavings}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Compras Realizadas</span>
                    <span className="font-bold text-neutral">89</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Puntos Acumulados</span>
                    <span className="font-bold text-secondary">{mockUser.points}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Alertas Activas</span>
                    <span className="font-bold text-accent">3</span>
                  </div>
                </div>

                <Button className="w-full mt-6 bg-primary hover:bg-primary/90">
                  <User className="w-4 h-4 mr-2" />
                  Editar Perfil
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2">
            <Tabs defaultValue="analytics" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="analytics">Análisis</TabsTrigger>
                <TabsTrigger value="preferences">Preferencias</TabsTrigger>
                <TabsTrigger value="notifications">Notificaciones</TabsTrigger>
                <TabsTrigger value="privacy">Privacidad</TabsTrigger>
              </TabsList>

              <TabsContent value="analytics" className="space-y-6">
                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <StatsCard
                    title="Ahorros Totales"
                    value={`€${mockAnalytics.totalSavings}`}
                    subtitle="Dinero ahorrado"
                    icon={PiggyBank}
                    variant="primary"
                    trend={{ value: "+€23.50 este mes", isPositive: true }}
                  />
                  <StatsCard
                    title="Compras"
                    value={mockAnalytics.totalPurchases}
                    subtitle="Productos comprados"
                    icon={ShoppingCart}
                    variant="secondary"
                  />
                  <StatsCard
                    title="Promedio"
                    value={`€${mockAnalytics.avgSavings}`}
                    subtitle="Ahorro por compra"
                    icon={PiggyBank}
                    variant="success"
                  />
                </div>

                {/* Savings Chart */}
                <Card>
                  <CardHeader>
                    <CardTitle>Ahorros Mensuales</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <AnalyticsChart data={mockAnalytics.monthlySavings} />
                  </CardContent>
                </Card>

                {/* Recent Purchases */}
                <Card>
                  <CardHeader>
                    <CardTitle>Compras Recientes</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {recentPurchases.map((purchase) => (
                        <div key={purchase.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                          <div className="flex items-center space-x-3">
                            <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                              <purchase.icon className="w-6 h-6 text-white" />
                            </div>
                            <div>
                              <div className="font-semibold text-neutral">{purchase.productName}</div>
                              <div className="text-sm text-gray-600">{purchase.supplier} • {purchase.date}</div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="font-bold text-primary">€{purchase.paidPrice}</div>
                            <div className="text-sm text-success">Ahorro: €{purchase.savings}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="preferences" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Información Personal</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="username">Nombre de Usuario</Label>
                        <Input id="username" value={mockUser.username} />
                      </div>
                      <div>
                        <Label htmlFor="email">Correo Electrónico</Label>
                        <Input id="email" value={mockUser.email} />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="location">Ubicación</Label>
                      <div className="flex items-center space-x-2">
                        <MapPin className="w-4 h-4 text-gray-500" />
                        <Input id="location" placeholder="Madrid, España" />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Preferencias Dietéticas</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {[
                        { id: "vegano", label: "Vegano" },
                        { id: "sin_gluten", label: "Sin Gluten" },
                        { id: "sin_lactosa", label: "Sin Lactosa" },
                        { id: "organico", label: "Orgánico" },
                      ].map((preference) => (
                        <div key={preference.id} className="flex items-center space-x-2">
                          <Checkbox 
                            id={preference.id}
                            checked={preferences.dietary.includes(preference.id)}
                            onCheckedChange={(checked) => handleDietaryChange(preference.id, checked as boolean)}
                          />
                          <Label htmlFor={preference.id}>{preference.label}</Label>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="notifications" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Bell className="w-5 h-5" />
                      <span>Configuración de Notificaciones</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="new-offers">Nuevas Ofertas</Label>
                        <p className="text-sm text-gray-600">Recibe notificaciones sobre nuevas ofertas cerca de ti</p>
                      </div>
                      <Switch 
                        id="new-offers"
                        checked={preferences.notifications.newOffers}
                        onCheckedChange={(checked) => handleNotificationChange('newOffers', checked)}
                      />
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="alerts">Alertas Personalizadas</Label>
                        <p className="text-sm text-gray-600">Notificaciones basadas en tus alertas configuradas</p>
                      </div>
                      <Switch 
                        id="alerts"
                        checked={preferences.notifications.personalizedAlerts}
                        onCheckedChange={(checked) => handleNotificationChange('personalizedAlerts', checked)}
                      />
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="reminders">Recordatorios de Compra</Label>
                        <p className="text-sm text-gray-600">Te recordamos productos que sueles comprar</p>
                      </div>
                      <Switch 
                        id="reminders"
                        checked={preferences.notifications.purchaseReminders}
                        onCheckedChange={(checked) => handleNotificationChange('purchaseReminders', checked)}
                      />
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="weekly-report">Reporte Semanal</Label>
                        <p className="text-sm text-gray-600">Resumen semanal de tus ahorros y actividad</p>
                      </div>
                      <Switch 
                        id="weekly-report"
                        checked={preferences.notifications.weeklyReport}
                        onCheckedChange={(checked) => handleNotificationChange('weeklyReport', checked)}
                      />
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="privacy" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Shield className="w-5 h-5" />
                      <span>Configuración de Privacidad</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="share-location">Compartir Ubicación</Label>
                        <p className="text-sm text-gray-600">Permite que la app use tu ubicación para encontrar ofertas cercanas</p>
                      </div>
                      <Switch 
                        id="share-location"
                        checked={preferences.privacy.shareLocation}
                        onCheckedChange={(checked) => handlePrivacyChange('shareLocation', checked)}
                      />
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="profile-visible">Perfil Visible</Label>
                        <p className="text-sm text-gray-600">Otros usuarios pueden ver tu perfil público</p>
                      </div>
                      <Switch 
                        id="profile-visible"
                        checked={preferences.privacy.profileVisible}
                        onCheckedChange={(checked) => handlePrivacyChange('profileVisible', checked)}
                      />
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="analytics">Análisis y Mejoras</Label>
                        <p className="text-sm text-gray-600">Ayúdanos a mejorar el servicio compartiendo datos anónimos de uso</p>
                      </div>
                      <Switch 
                        id="analytics"
                        checked={preferences.privacy.analyticsOptIn}
                        onCheckedChange={(checked) => handlePrivacyChange('analyticsOptIn', checked)}
                      />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Gestión de Datos</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <Button variant="outline" className="w-full justify-start">
                      <Eye className="w-4 h-4 mr-2" />
                      Ver mis datos
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <Settings className="w-4 h-4 mr-2" />
                      Exportar datos
                    </Button>
                    <Button variant="destructive" className="w-full justify-start">
                      <Shield className="w-4 h-4 mr-2" />
                      Eliminar cuenta
                    </Button>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>

        {/* Save Button */}
        <div className="mt-8 text-center">
          <Button size="lg" className="bg-primary hover:bg-primary/90 px-8">
            <Settings className="w-4 h-4 mr-2" />
            Guardar Cambios
          </Button>
        </div>
      </div>
    </div>
  );
}
