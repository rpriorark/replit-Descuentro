import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatsCard } from "@/components/stats-card";
import { AnalyticsChart } from "@/components/charts/analytics-chart";
import { PiggyBank, ShoppingCart, Bell, TrendingUp, Apple, Pizza, Croissant } from "lucide-react";
import { useQuery } from "@tanstack/react-query";

export default function UserDashboard() {
  // Mock user ID - in real app, this would come from auth
  const userId = 3;

  const { data: analytics } = useQuery({
    queryKey: ['/api/analytics/user', userId],
  });

  const { data: purchases = [] } = useQuery({
    queryKey: ['/api/purchases/user', userId],
  });

  const { data: alerts = [] } = useQuery({
    queryKey: ['/api/alerts/user', userId],
  });

  const mockAnalytics = {
    totalSavings: 156.80,
    totalPurchases: 89,
    avgSavings: 19.60,
    activeAlerts: 3,
    monthlySavings: [
      { month: 'Jul', savings: 23.50 },
      { month: 'Aug', savings: 31.20 },
      { month: 'Sep', savings: 28.90 },
      { month: 'Oct', savings: 35.40 },
      { month: 'Nov', savings: 42.10 },
      { month: 'Dec', savings: 38.70 },
    ],
  };

  const mockPurchases = [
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

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-neutral font-poppins mb-4">Mi Dashboard</h1>
          <p className="text-xl text-gray-600">Revisa tus ahorros y historial de compras</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatsCard
            title="Ahorros Totales"
            value={`€${mockAnalytics.totalSavings}`}
            subtitle="Dinero ahorrado"
            icon={PiggyBank}
            variant="primary"
            trend={{ value: "+€23.50 este mes", isPositive: true }}
          />
          <StatsCard
            title="Compras Realizadas"
            value={mockAnalytics.totalPurchases}
            subtitle="Productos comprados"
            icon={ShoppingCart}
            variant="secondary"
          />
          <StatsCard
            title="Ahorro Promedio"
            value={`€${mockAnalytics.avgSavings}`}
            subtitle="Por compra"
            icon={TrendingUp}
            variant="success"
          />
          <StatsCard
            title="Alertas Activas"
            value={mockAnalytics.activeAlerts}
            subtitle="Notificaciones configuradas"
            icon={Bell}
            variant="accent"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Savings Chart */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <TrendingUp className="w-5 h-5" />
                <span>Ahorros Mensuales</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <AnalyticsChart data={mockAnalytics.monthlySavings} />
            </CardContent>
          </Card>

          {/* User Profile Summary */}
          <Card>
            <CardHeader>
              <CardTitle>Perfil de Usuario</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white text-xl font-bold">MG</span>
                </div>
                <h3 className="text-xl font-bold text-neutral">María González</h3>
                <p className="text-gray-600">Usuario desde Enero 2024</p>
              </div>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Nivel de Usuario</span>
                  <span className="bg-accent text-white px-3 py-1 rounded-full text-sm font-semibold">Oro</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Puntos Acumulados</span>
                  <span className="font-bold text-primary">2,340</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Productos Favoritos</span>
                  <span className="font-bold text-secondary">Lácteos, Pan</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Recent Purchases */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Historial de Compras Recientes</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockPurchases.map((purchase) => (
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
        </div>
      </div>
    </div>
  );
}
