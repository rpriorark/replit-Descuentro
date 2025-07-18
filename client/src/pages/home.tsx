import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { StatsCard } from "@/components/stats-card";
import { DealCard } from "@/components/deal-card";
import { PiggyBank, Recycle, Users, MapPin, Store, Filter } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";

export default function Home() {
  const { data: products = [], isLoading } = useQuery({
    queryKey: ['/api/products'],
  });

  const { data: suppliers = [] } = useQuery({
    queryKey: ['/api/suppliers'],
  });

  const { data: analytics } = useQuery({
    queryKey: ['/api/analytics/platform'],
  });

  const mockDeals = [
    {
      id: 1,
      name: "Fresas Frescas 500g",
      originalPrice: "5.99",
      currentPrice: "1.99",
      discountPercentage: 65,
      expiryDate: new Date().toISOString(),
      imageUrl: "https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200",
    },
    {
      id: 2,
      name: "Pan Artesanal Integral",
      originalPrice: "5.00",
      currentPrice: "2.50",
      discountPercentage: 50,
      expiryDate: new Date(Date.now() + 86400000).toISOString(),
      imageUrl: "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200",
    },
    {
      id: 3,
      name: "Yogur Griego Natural x6",
      originalPrice: "6.00",
      currentPrice: "3.60",
      discountPercentage: 40,
      expiryDate: new Date(Date.now() + 172800000).toISOString(),
      imageUrl: "https://images.unsplash.com/photo-1628088062854-d1870b4553da?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200",
    },
  ];

  const mockSuppliers = [
    { businessName: "Supermercado López", distance: "0.5 km" },
    { businessName: "Panadería Central", distance: "1.2 km" },
    { businessName: "Farmacia Salud", distance: "0.8 km" },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-6xl font-bold text-neutral mb-6 font-poppins">
              Encuentra las mejores <span className="text-primary">ofertas</span> cerca de ti
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Descubre productos próximos a vencer con grandes descuentos. Ahorra dinero mientras ayudas a reducir el desperdicio.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/map">
                <Button size="lg" className="gradient-primary text-white font-semibold">
                  <MapPin className="w-5 h-5 mr-2" />
                  Explorar Ofertas Cerca
                </Button>
              </Link>
              <Link href="/supplier-dashboard">
                <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white">
                  <Store className="w-5 h-5 mr-2" />
                  Soy Comercio
                </Button>
              </Link>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            <StatsCard
              title="Ahorros Totales"
              value="€25,000"
              subtitle="Ahorros totales generados"
              icon={PiggyBank}
              variant="primary"
            />
            <StatsCard
              title="Productos Salvados"
              value="1,250"
              subtitle="Productos salvados del desperdicio"
              icon={Recycle}
              variant="secondary"
            />
            <StatsCard
              title="Usuarios Activos"
              value="15,000+"
              subtitle="Usuarios activos"
              icon={Users}
              variant="accent"
            />
          </div>
        </div>
      </section>

      {/* Live Deals Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-4xl font-bold text-neutral font-poppins">Ofertas en Vivo</h2>
            <div className="flex items-center space-x-4">
              <Select>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Todos los productos" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos los productos</SelectItem>
                  <SelectItem value="food">Alimentos</SelectItem>
                  <SelectItem value="cosmetics">Cosméticos</SelectItem>
                  <SelectItem value="medicine">Medicamentos</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white">
                <Filter className="w-4 h-4 mr-2" />
                Filtros
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockDeals.map((deal, index) => (
              <DealCard
                key={deal.id}
                product={deal}
                supplier={mockSuppliers[index]}
                onCreateAlert={() => {
                  // Handle create alert
                }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-neutral text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 gradient-primary rounded-lg flex items-center justify-center">
                  <Store className="text-white w-4 h-4" />
                </div>
                <span className="text-xl font-bold font-poppins">Descuentro</span>
              </div>
              <p className="text-gray-400">Encuentra las mejores ofertas y ayuda a reducir el desperdicio de alimentos.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Para Usuarios</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Cómo funciona</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Descargar app</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Soporte</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Para Comercios</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Únete a nosotros</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Dashboard</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Precios</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Síguenos</h4>
              <div className="flex space-x-4">
                <Button variant="ghost" size="sm" className="w-10 h-10 bg-gray-700 hover:bg-primary">
                  <i className="fab fa-facebook"></i>
                </Button>
                <Button variant="ghost" size="sm" className="w-10 h-10 bg-gray-700 hover:bg-primary">
                  <i className="fab fa-twitter"></i>
                </Button>
                <Button variant="ghost" size="sm" className="w-10 h-10 bg-gray-700 hover:bg-primary">
                  <i className="fab fa-instagram"></i>
                </Button>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Descuentro. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
