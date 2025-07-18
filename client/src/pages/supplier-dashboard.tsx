import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { StatsCard } from "@/components/stats-card";
import { SalesChart } from "@/components/charts/sales-chart";
import { Euro, ShoppingCart, AlertTriangle, Recycle, TrendingUp, Package, Megaphone, Users, Plus, Edit, Trash2 } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

export default function SupplierDashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  
  // Mock supplier ID - in real app, this would come from auth
  const supplierId = 1;

  const { data: analytics } = useQuery({
    queryKey: ['/api/analytics/supplier', supplierId],
  });

  const { data: products = [] } = useQuery({
    queryKey: ['/api/products/supplier', supplierId],
  });

  const { data: campaigns = [] } = useQuery({
    queryKey: ['/api/campaigns/supplier', supplierId],
  });

  const mockAnalytics = {
    totalRevenue: 2340,
    totalProductsSold: 147,
    expiringSoon: 23,
    productsSaved: 89,
    dailySales: [
      { date: '2024-01-01', sales: 450, orders: 12 },
      { date: '2024-01-02', sales: 620, orders: 18 },
      { date: '2024-01-03', sales: 380, orders: 10 },
      { date: '2024-01-04', sales: 890, orders: 24 },
      { date: '2024-01-05', sales: 1200, orders: 32 },
      { date: '2024-01-06', sales: 750, orders: 19 },
      { date: '2024-01-07', sales: 980, orders: 26 },
    ],
  };

  const mockProducts = [
    {
      id: 1,
      name: "Pan Integral",
      category: "Panadería",
      currentPrice: "2.50",
      originalPrice: "5.00",
      stock: 15,
      expiryDate: new Date(Date.now() + 86400000).toISOString(),
      status: "expiring",
    },
    {
      id: 2,
      name: "Queso Fresco",
      category: "Lácteos",
      currentPrice: "3.25",
      originalPrice: "6.50",
      stock: 8,
      expiryDate: new Date().toISOString(),
      status: "critical",
    },
    {
      id: 3,
      name: "Manzanas",
      category: "Frutas",
      currentPrice: "1.80",
      originalPrice: "3.00",
      stock: 25,
      expiryDate: new Date(Date.now() + 259200000).toISOString(),
      status: "good",
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "critical": return "bg-destructive";
      case "expiring": return "bg-warning";
      case "good": return "bg-success";
      default: return "bg-gray-400";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "critical": return "Crítico";
      case "expiring": return "Expirando";
      case "good": return "Bueno";
      default: return "Desconocido";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-neutral font-poppins mb-4">Dashboard de Proveedores</h1>
          <p className="text-xl text-gray-600">Gestiona tu inventario y maximiza tus ventas</p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="overview">Resumen</TabsTrigger>
            <TabsTrigger value="inventory">Inventario</TabsTrigger>
            <TabsTrigger value="promotions">Promociones</TabsTrigger>
            <TabsTrigger value="customers">Clientes</TabsTrigger>
            <TabsTrigger value="revenue">Ingresos</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-8">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatsCard
                title="Ingresos Hoy"
                value={`€${mockAnalytics.totalRevenue}`}
                subtitle="Ingresos Hoy"
                icon={Euro}
                variant="primary"
                trend={{ value: "+12% vs ayer", isPositive: true }}
              />
              <StatsCard
                title="Productos Vendidos"
                value={mockAnalytics.totalProductsSold}
                subtitle="Productos Vendidos"
                icon={ShoppingCart}
                variant="secondary"
                trend={{ value: "+8% vs ayer", isPositive: true }}
              />
              <StatsCard
                title="Productos Próximos"
                value={mockAnalytics.expiringSoon}
                subtitle="Expiran en 2 días"
                icon={AlertTriangle}
                variant="warning"
                trend={{ value: "Expiran en 2 días", isPositive: false }}
              />
              <StatsCard
                title="Productos Salvados"
                value={mockAnalytics.productsSaved}
                subtitle="Esta semana"
                icon={Recycle}
                variant="success"
                trend={{ value: "Esta semana", isPositive: true }}
              />
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <TrendingUp className="w-5 h-5" />
                    <span>Ventas por Día</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <SalesChart data={mockAnalytics.dailySales} />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Insights de Rendimiento</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Clientes Nuevos</span>
                      <span className="font-semibold text-neutral">+15 esta semana</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Tasa de Conversión</span>
                      <span className="font-semibold text-success">68%</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Satisfacción Cliente</span>
                      <div className="flex items-center">
                        <div className="flex text-yellow-400 mr-2">
                          ⭐⭐⭐⭐⭐
                        </div>
                        <span className="font-semibold text-neutral">4.8</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Ahorro Promedio</span>
                      <span className="font-semibold text-primary">€12.50</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="inventory" className="space-y-8">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-neutral">Gestión de Inventario</h2>
              <Button className="bg-primary hover:bg-primary/90">
                <Plus className="w-4 h-4 mr-2" />
                Agregar Producto
              </Button>
            </div>

            <div className="grid gap-4">
              {mockProducts.map((product) => (
                <Card key={product.id}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${getStatusColor(product.status)} text-white`}>
                          <Package className="w-6 h-6" />
                        </div>
                        <div>
                          <div className="font-semibold text-neutral">{product.name}</div>
                          <div className="text-sm text-gray-600">{product.category}</div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-6">
                        <div className="text-right">
                          <div className="font-semibold text-primary">€{product.currentPrice}</div>
                          <div className="text-sm text-gray-500 line-through">€{product.originalPrice}</div>
                        </div>
                        <div className="text-right">
                          <div className="font-semibold text-neutral">Stock: {product.stock}</div>
                          <div className={`text-sm px-2 py-1 rounded-full text-white ${getStatusColor(product.status)}`}>
                            {getStatusText(product.status)}
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Button variant="outline" size="sm">
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button variant="outline" size="sm" className="text-destructive">
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="promotions" className="space-y-8">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-neutral">Gestión de Promociones</h2>
              <Button className="bg-primary hover:bg-primary/90">
                <Plus className="w-4 h-4 mr-2" />
                Nueva Campaña
              </Button>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Crear Nueva Promoción</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="campaign-name">Nombre de la Campaña</Label>
                    <Input id="campaign-name" placeholder="Ej: Descuentos de Fin de Semana" />
                  </div>
                  <div>
                    <Label htmlFor="product-select">Producto</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Seleccionar producto" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="bread">Pan Integral</SelectItem>
                        <SelectItem value="cheese">Queso Fresco</SelectItem>
                        <SelectItem value="apples">Manzanas</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="discount">Descuento (%)</Label>
                    <Input id="discount" type="number" placeholder="50" />
                  </div>
                  <div>
                    <Label htmlFor="budget">Presupuesto</Label>
                    <Input id="budget" type="number" placeholder="100" />
                  </div>
                </div>
                <Button className="w-full bg-primary hover:bg-primary/90">
                  <Megaphone className="w-4 h-4 mr-2" />
                  Lanzar Campaña
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="customers" className="space-y-8">
            <h2 className="text-2xl font-bold text-neutral">Análisis de Clientes</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <StatsCard
                title="Clientes Nuevos"
                value="15"
                subtitle="Esta semana"
                icon={Users}
                variant="primary"
              />
              <StatsCard
                title="Tasa de Retención"
                value="85%"
                subtitle="Clientes recurrentes"
                icon={TrendingUp}
                variant="success"
              />
              <StatsCard
                title="Satisfacción"
                value="4.8/5"
                subtitle="Calificación promedio"
                icon={Users}
                variant="accent"
              />
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Clientes Frecuentes</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { name: "María González", purchases: 12, savings: "€45.50" },
                    { name: "Carlos Ruiz", purchases: 8, savings: "€32.20" },
                    { name: "Ana Martín", purchases: 15, savings: "€67.80" },
                  ].map((customer, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white font-semibold">
                          {customer.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <div className="font-semibold text-neutral">{customer.name}</div>
                          <div className="text-sm text-gray-600">{customer.purchases} compras</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold text-success">{customer.savings}</div>
                        <div className="text-sm text-gray-600">Ahorros totales</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="revenue" className="space-y-8">
            <h2 className="text-2xl font-bold text-neutral">Análisis de Ingresos</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatsCard
                title="Ingresos Mensuales"
                value="€8,450"
                subtitle="Este mes"
                icon={Euro}
                variant="primary"
                trend={{ value: "+18% vs mes anterior", isPositive: true }}
              />
              <StatsCard
                title="Ticket Promedio"
                value="€15.90"
                subtitle="Por compra"
                icon={ShoppingCart}
                variant="secondary"
              />
              <StatsCard
                title="ROI Promociones"
                value="320%"
                subtitle="Retorno de inversión"
                icon={TrendingUp}
                variant="success"
              />
              <StatsCard
                title="Margen Neto"
                value="28%"
                subtitle="Margen de ganancia"
                icon={Euro}
                variant="accent"
              />
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Desglose de Ingresos</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Productos Frescos</span>
                    <span className="font-semibold text-neutral">€3,200 (38%)</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Panadería</span>
                    <span className="font-semibold text-neutral">€2,850 (34%)</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Lácteos</span>
                    <span className="font-semibold text-neutral">€1,900 (22%)</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Otros</span>
                    <span className="font-semibold text-neutral">€500 (6%)</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
