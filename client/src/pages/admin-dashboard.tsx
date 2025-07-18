import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { StatsCard } from "@/components/stats-card";
import { SalesChart } from "@/components/charts/sales-chart";
import { AnalyticsChart } from "@/components/charts/analytics-chart";
import { 
  Users, 
  Store, 
  Package, 
  Euro, 
  TrendingUp, 
  Shield, 
  BarChart3, 
  Settings,
  AlertTriangle,
  CheckCircle,
  Clock,
  Eye,
  Edit,
  Trash2
} from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  
  const { data: platformAnalytics } = useQuery({
    queryKey: ['/api/analytics/platform'],
  });

  const { data: users = [] } = useQuery({
    queryKey: ['/api/users'],
  });

  const { data: suppliers = [] } = useQuery({
    queryKey: ['/api/suppliers'],
  });

  const mockPlatformData = {
    totalUsers: 15243,
    totalSuppliers: 87,
    totalProducts: 1856,
    totalRevenue: 125680,
    totalSavings: 45320,
    activeUsers: 9146,
    conversionRate: 68,
    avgOrderValue: 23.45,
    monthlyGrowth: [
      { month: 'Jul', savings: 32500 },
      { month: 'Aug', savings: 38200 },
      { month: 'Sep', savings: 41800 },
      { month: 'Oct', savings: 39500 },
      { month: 'Nov', savings: 44200 },
      { month: 'Dec', savings: 45320 },
    ],
    dailyTransactions: [
      { date: '2024-01-01', sales: 4500, orders: 120 },
      { date: '2024-01-02', sales: 6200, orders: 180 },
      { date: '2024-01-03', sales: 3800, orders: 100 },
      { date: '2024-01-04', sales: 8900, orders: 240 },
      { date: '2024-01-05', sales: 12000, orders: 320 },
      { date: '2024-01-06', sales: 7500, orders: 190 },
      { date: '2024-01-07', sales: 9800, orders: 260 },
    ],
  };

  const mockUsers = [
    {
      id: 1,
      username: "maria",
      email: "maria@example.com",
      role: "user",
      totalSavings: "156.80",
      joinDate: "2024-01-15",
      status: "active",
      purchases: 89,
    },
    {
      id: 2,
      username: "supplier1",
      email: "supplier@lopez.com",
      role: "supplier",
      totalSavings: "0.00",
      joinDate: "2024-01-10",
      status: "active",
      purchases: 0,
    },
    {
      id: 3,
      username: "carlos",
      email: "carlos@example.com",
      role: "user",
      totalSavings: "89.50",
      joinDate: "2024-02-01",
      status: "inactive",
      purchases: 34,
    },
  ];

  const mockSuppliers = [
    {
      id: 1,
      businessName: "Supermercado López",
      email: "supplier@lopez.com",
      businessType: "supermercado",
      status: "active",
      revenue: "€12,450",
      productsCount: 23,
      rating: 4.8,
    },
    {
      id: 2,
      businessName: "Farmacia Salud",
      email: "info@farmaciasalud.com",
      businessType: "farmacia",
      status: "pending",
      revenue: "€3,200",
      productsCount: 8,
      rating: 4.5,
    },
    {
      id: 3,
      businessName: "Panadería Central",
      email: "contacto@panaderiacentral.com",
      businessType: "panaderia",
      status: "active",
      revenue: "€8,900",
      productsCount: 15,
      rating: 4.9,
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "bg-success";
      case "pending": return "bg-warning";
      case "inactive": return "bg-gray-400";
      case "suspended": return "bg-destructive";
      default: return "bg-gray-400";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "active": return "Activo";
      case "pending": return "Pendiente";
      case "inactive": return "Inactivo";
      case "suspended": return "Suspendido";
      default: return "Desconocido";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-neutral font-poppins mb-4">Panel de Administración</h1>
          <p className="text-xl text-gray-600">Gestión y análisis de la plataforma Descuentro</p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="overview">Resumen</TabsTrigger>
            <TabsTrigger value="users">Usuarios</TabsTrigger>
            <TabsTrigger value="suppliers">Proveedores</TabsTrigger>
            <TabsTrigger value="analytics">Análisis</TabsTrigger>
            <TabsTrigger value="settings">Configuración</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-8">
            {/* Platform Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatsCard
                title="Usuarios Totales"
                value={mockPlatformData.totalUsers.toLocaleString()}
                subtitle="Usuarios registrados"
                icon={Users}
                variant="primary"
                trend={{ value: "+12% este mes", isPositive: true }}
              />
              <StatsCard
                title="Proveedores"
                value={mockPlatformData.totalSuppliers}
                subtitle="Comercios activos"
                icon={Store}
                variant="secondary"
                trend={{ value: "+5 nuevos", isPositive: true }}
              />
              <StatsCard
                title="Productos"
                value={mockPlatformData.totalProducts.toLocaleString()}
                subtitle="En la plataforma"
                icon={Package}
                variant="accent"
              />
              <StatsCard
                title="Ingresos"
                value={`€${mockPlatformData.totalRevenue.toLocaleString()}`}
                subtitle="Ingresos totales"
                icon={Euro}
                variant="success"
                trend={{ value: "+18% vs mes anterior", isPositive: true }}
              />
            </div>

            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Métricas Clave</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Usuarios Activos</span>
                    <span className="font-bold text-success">{mockPlatformData.activeUsers.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Tasa de Conversión</span>
                    <span className="font-bold text-primary">{mockPlatformData.conversionRate}%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Valor Promedio Pedido</span>
                    <span className="font-bold text-secondary">€{mockPlatformData.avgOrderValue}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Ahorros Generados</span>
                    <span className="font-bold text-accent">€{mockPlatformData.totalSavings.toLocaleString()}</span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Estado del Sistema</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-success" />
                    <span className="text-sm">API funcionando correctamente</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-success" />
                    <span className="text-sm">Base de datos operativa</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Clock className="w-5 h-5 text-warning" />
                    <span className="text-sm">Mantenimiento programado</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-success" />
                    <span className="text-sm">Pagos procesándose</span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Alertas del Sistema</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="p-3 bg-yellow-50 rounded-lg border-l-4 border-warning">
                    <div className="flex items-center space-x-2">
                      <AlertTriangle className="w-4 h-4 text-warning" />
                      <span className="text-sm font-semibold">Revisión pendiente</span>
                    </div>
                    <p className="text-xs text-gray-600 mt-1">3 proveedores esperando aprobación</p>
                  </div>
                  <div className="p-3 bg-green-50 rounded-lg border-l-4 border-success">
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-success" />
                      <span className="text-sm font-semibold">Sistema estable</span>
                    </div>
                    <p className="text-xs text-gray-600 mt-1">Rendimiento óptimo</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle>Transacciones Diarias</CardTitle>
                </CardHeader>
                <CardContent>
                  <SalesChart data={mockPlatformData.dailyTransactions} />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Crecimiento Mensual</CardTitle>
                </CardHeader>
                <CardContent>
                  <AnalyticsChart data={mockPlatformData.monthlyGrowth} />
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="users" className="space-y-8">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-neutral">Gestión de Usuarios</h2>
              <div className="flex items-center space-x-4">
                <Button variant="outline">
                  <Eye className="w-4 h-4 mr-2" />
                  Exportar
                </Button>
                <Button className="bg-primary hover:bg-primary/90">
                  <Users className="w-4 h-4 mr-2" />
                  Nuevo Usuario
                </Button>
              </div>
            </div>

            <Card>
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Usuario</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Rol</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ahorros</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Estado</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Fecha Registro</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Acciones</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {mockUsers.map((user) => (
                        <tr key={user.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white font-semibold">
                                {user.username.substring(0, 2).toUpperCase()}
                              </div>
                              <div className="ml-4">
                                <div className="text-sm font-medium text-neutral">{user.username}</div>
                                <div className="text-sm text-gray-500">{user.email}</div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <Badge variant={user.role === 'admin' ? 'destructive' : user.role === 'supplier' ? 'default' : 'secondary'}>
                              {user.role}
                            </Badge>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral">
                            €{user.totalSavings}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <Badge className={`${getStatusColor(user.status)} text-white`}>
                              {getStatusText(user.status)}
                            </Badge>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {new Date(user.joinDate).toLocaleDateString()}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                            <div className="flex items-center space-x-2">
                              <Button variant="ghost" size="sm">
                                <Eye className="w-4 h-4" />
                              </Button>
                              <Button variant="ghost" size="sm">
                                <Edit className="w-4 h-4" />
                              </Button>
                              <Button variant="ghost" size="sm" className="text-destructive">
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="suppliers" className="space-y-8">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-neutral">Gestión de Proveedores</h2>
              <div className="flex items-center space-x-4">
                <Button variant="outline">
                  <Eye className="w-4 h-4 mr-2" />
                  Exportar
                </Button>
                <Button className="bg-primary hover:bg-primary/90">
                  <Store className="w-4 h-4 mr-2" />
                  Nuevo Proveedor
                </Button>
              </div>
            </div>

            <div className="grid gap-6">
              {mockSuppliers.map((supplier) => (
                <Card key={supplier.id}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
                          <Store className="w-8 h-8 text-white" />
                        </div>
                        <div>
                          <h3 className="text-lg font-bold text-neutral">{supplier.businessName}</h3>
                          <p className="text-sm text-gray-600">{supplier.email}</p>
                          <div className="flex items-center space-x-4 mt-2">
                            <Badge variant="outline">{supplier.businessType}</Badge>
                            <Badge className={`${getStatusColor(supplier.status)} text-white`}>
                              {getStatusText(supplier.status)}
                            </Badge>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="grid grid-cols-3 gap-4 text-center">
                          <div>
                            <div className="text-lg font-bold text-primary">{supplier.revenue}</div>
                            <div className="text-sm text-gray-600">Ingresos</div>
                          </div>
                          <div>
                            <div className="text-lg font-bold text-secondary">{supplier.productsCount}</div>
                            <div className="text-sm text-gray-600">Productos</div>
                          </div>
                          <div>
                            <div className="text-lg font-bold text-accent">{supplier.rating}</div>
                            <div className="text-sm text-gray-600">Rating</div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2 mt-4">
                          <Button variant="outline" size="sm">
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button variant="outline" size="sm" className="text-destructive">
                            <Shield className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-8">
            <h2 className="text-2xl font-bold text-neutral">Análisis Avanzado</h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle>Rendimiento por Categoría</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Alimentos Frescos</span>
                      <span className="font-semibold text-neutral">€32,500 (42%)</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Panadería</span>
                      <span className="font-semibold text-neutral">€28,300 (36%)</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Lácteos</span>
                      <span className="font-semibold text-neutral">€12,800 (16%)</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Otros</span>
                      <span className="font-semibold text-neutral">€4,900 (6%)</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Métricas de Engagement</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Tiempo Promedio en App</span>
                      <span className="font-semibold text-neutral">12 min</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Sesiones por Usuario</span>
                      <span className="font-semibold text-neutral">4.2/día</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Tasa de Retención</span>
                      <span className="font-semibold text-success">76%</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">NPS Score</span>
                      <span className="font-semibold text-primary">8.4/10</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Tendencias Semanales</CardTitle>
              </CardHeader>
              <CardContent>
                <SalesChart data={mockPlatformData.dailyTransactions} />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="settings" className="space-y-8">
            <h2 className="text-2xl font-bold text-neutral">Configuración del Sistema</h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Settings className="w-5 h-5" />
                    <span>Configuración General</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button variant="outline" className="w-full justify-start">
                    <BarChart3 className="w-4 h-4 mr-2" />
                    Configurar métricas
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Users className="w-4 h-4 mr-2" />
                    Gestionar roles
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Shield className="w-4 h-4 mr-2" />
                    Configuración de seguridad
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Settings className="w-4 h-4 mr-2" />
                    Configuración de API
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Mantenimiento del Sistema</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button variant="outline" className="w-full justify-start">
                    <Eye className="w-4 h-4 mr-2" />
                    Ver logs del sistema
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <TrendingUp className="w-4 h-4 mr-2" />
                    Optimizar base de datos
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Shield className="w-4 h-4 mr-2" />
                    Backup de datos
                  </Button>
                  <Button variant="destructive" className="w-full justify-start">
                    <AlertTriangle className="w-4 h-4 mr-2" />
                    Modo mantenimiento
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
