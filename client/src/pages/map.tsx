import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, Store, Utensils, Pill, Sparkles, Percent, Navigation, Filter } from "lucide-react";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";

export default function MapView() {
  const [selectedFilter, setSelectedFilter] = useState("all");
  
  const { data: suppliers = [] } = useQuery({
    queryKey: ['/api/suppliers'],
  });

  const { data: products = [] } = useQuery({
    queryKey: ['/api/products'],
  });

  const mockStores = [
    {
      id: 1,
      name: "Supermercado López",
      distance: "0.5 km",
      activeDeals: 8,
      coordinates: { x: 16, y: 20 },
      type: "supermercado",
      color: "bg-primary",
    },
    {
      id: 2,
      name: "Farmacia Salud",
      distance: "0.8 km",
      activeDeals: 3,
      coordinates: { x: 75, y: 32 },
      type: "farmacia",
      color: "bg-destructive",
    },
    {
      id: 3,
      name: "Panadería Central",
      distance: "1.2 km",
      activeDeals: 5,
      coordinates: { x: 32, y: 80 },
      type: "panaderia",
      color: "bg-secondary",
    },
  ];

  const filterOptions = [
    { id: "all", label: "Todos", icon: Store, active: true },
    { id: "food", label: "Alimentos", icon: Utensils, active: false },
    { id: "medicine", label: "Medicinas", icon: Pill, active: false },
    { id: "cosmetics", label: "Cosméticos", icon: Sparkles, active: false },
    { id: "high-discount", label: ">50% OFF", icon: Percent, active: false },
  ];

  const getStoreIcon = (type: string) => {
    switch (type) {
      case "farmacia": return Pill;
      case "panaderia": return Utensils;
      default: return Store;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-neutral font-poppins mb-4">Mapa de Ofertas</h1>
          <p className="text-xl text-gray-600">Encuentra las mejores ofertas cerca de tu ubicación</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Map View */}
          <div className="lg:col-span-2">
            <Card className="overflow-hidden shadow-xl">
              <div className="relative h-96 bg-gradient-to-br from-blue-100 to-green-100">
                {/* Background map image effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-200/50 to-green-200/50" />
                
                {/* Map markers */}
                {mockStores.map((store) => {
                  const StoreIcon = getStoreIcon(store.type);
                  return (
                    <div
                      key={store.id}
                      className={`absolute w-12 h-12 ${store.color} rounded-full flex items-center justify-center shadow-lg pulse-animation cursor-pointer hover:scale-110 transition-transform`}
                      style={{ 
                        left: `${store.coordinates.x}%`, 
                        top: `${store.coordinates.y}%`,
                        transform: 'translate(-50%, -50%)'
                      }}
                    >
                      <StoreIcon className="text-white w-6 h-6" />
                    </div>
                  );
                })}

                {/* Store info popup */}
                <div className="absolute top-4 right-4 glass-effect rounded-lg p-3 max-w-xs">
                  <div className="text-sm font-semibold text-neutral">Supermercado López</div>
                  <div className="text-xs text-gray-600">8 ofertas activas</div>
                  <div className="text-xs text-secondary font-semibold">0.5 km de distancia</div>
                </div>

                {/* Navigation button */}
                <div className="absolute bottom-4 right-4">
                  <Button className="gradient-primary text-white shadow-lg">
                    <Navigation className="w-4 h-4 mr-2" />
                    Mi Ubicación
                  </Button>
                </div>
              </div>
            </Card>

            {/* Map Controls */}
            <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-3">
              {filterOptions.map((filter) => (
                <Button
                  key={filter.id}
                  variant={selectedFilter === filter.id ? "default" : "outline"}
                  className={`${selectedFilter === filter.id ? 'bg-primary text-white' : 'bg-white text-neutral hover:bg-gray-100'} font-semibold`}
                  onClick={() => setSelectedFilter(filter.id)}
                >
                  <filter.icon className="w-4 h-4 mr-2" />
                  {filter.label}
                </Button>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Nearby Stores */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <MapPin className="w-5 h-5" />
                  <span>Tiendas Cercanas</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockStores.map((store) => (
                    <div key={store.id} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer">
                      <div className={`w-3 h-3 ${store.color} rounded-full`} />
                      <div className="flex-1">
                        <div className="font-semibold text-neutral">{store.name}</div>
                        <div className="text-sm text-gray-600">{store.distance} • {store.activeDeals} ofertas</div>
                      </div>
                      <Button variant="ghost" size="sm">
                        <Navigation className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Filters */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Filter className="w-5 h-5" />
                  <span>Filtros Rápidos</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <Button className="w-full justify-start bg-primary text-white hover:bg-primary/90">
                    <Utensils className="w-4 h-4 mr-2" />
                    Alimentos Frescos
                  </Button>
                  <Button variant="outline" className="w-full justify-start hover:bg-gray-100">
                    <Pill className="w-4 h-4 mr-2" />
                    Medicamentos
                  </Button>
                  <Button variant="outline" className="w-full justify-start hover:bg-gray-100">
                    <Sparkles className="w-4 h-4 mr-2" />
                    Cosméticos
                  </Button>
                  <Button variant="outline" className="w-full justify-start hover:bg-gray-100">
                    <Percent className="w-4 h-4 mr-2" />
                    Más del 50% OFF
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Featured Deals */}
            <Card>
              <CardHeader>
                <CardTitle>Ofertas Destacadas</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="p-3 bg-green-50 rounded-lg border-l-4 border-success">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-semibold text-neutral">Fresas Frescas</span>
                      <Badge className="bg-destructive text-white">65% OFF</Badge>
                    </div>
                    <div className="text-sm text-gray-600">Supermercado López • 0.5 km</div>
                    <div className="text-lg font-bold text-primary">€1.99 <span className="text-sm text-gray-500 line-through">€5.99</span></div>
                  </div>
                  
                  <div className="p-3 bg-orange-50 rounded-lg border-l-4 border-warning">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-semibold text-neutral">Pan Artesanal</span>
                      <Badge className="bg-warning text-white">50% OFF</Badge>
                    </div>
                    <div className="text-sm text-gray-600">Panadería Central • 1.2 km</div>
                    <div className="text-lg font-bold text-primary">€2.50 <span className="text-sm text-gray-500 line-through">€5.00</span></div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Route Planning */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Planificador de Ruta</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <MapPin className="text-white text-2xl" />
                </div>
                <h3 className="font-semibold text-neutral mb-2">Ruta Optimizada</h3>
                <p className="text-sm text-gray-600">Calcula la ruta más eficiente para visitar múltiples tiendas</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 gradient-secondary rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Navigation className="text-white text-2xl" />
                </div>
                <h3 className="font-semibold text-neutral mb-2">Navegación GPS</h3>
                <p className="text-sm text-gray-600">Dirección paso a paso hasta cada ubicación</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 gradient-accent rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Store className="text-white text-2xl" />
                </div>
                <h3 className="font-semibold text-neutral mb-2">Horarios</h3>
                <p className="text-sm text-gray-600">Verifica horarios de apertura y disponibilidad</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
