import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { StatsCard } from "@/components/stats-card";
import { DealCard } from "@/components/deal-card";
import { PiggyBank, Recycle, Users, MapPin, Store, Filter, ShoppingCart } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";

// Componente SVG futurista juvenil
const FuturisticHeroImage = () => {
  return (
    <svg
      width="400"
      height="400"
      viewBox="0 0 400 400"
      className="w-full h-auto max-w-md hover:scale-105 transition-transform duration-700"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="primaryGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FF6B35" />
          <stop offset="100%" stopColor="#5DD9C4" />
        </linearGradient>
        <linearGradient id="accentGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFD23F" />
          <stop offset="100%" stopColor="#FF6B35" />
        </linearGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
          <feMerge> 
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      
      {/* Fondo con formas flotantes */}
      <circle cx="100" cy="80" r="30" fill="url(#primaryGradient)" opacity="0.2" className="animate-pulse">
        <animateTransform
          attributeName="transform"
          type="translate"
          values="0,0; 10,5; 0,0"
          dur="4s"
          repeatCount="indefinite"
        />
      </circle>
      
      <rect x="320" y="150" width="40" height="40" rx="8" fill="url(#accentGradient)" opacity="0.3" className="animate-pulse">
        <animateTransform
          attributeName="transform"
          type="rotate"
          values="0 340 170; 360 340 170"
          dur="8s"
          repeatCount="indefinite"
        />
      </rect>
      
      {/* Smartphone principal */}
      <rect x="150" y="80" width="100" height="180" rx="20" fill="#1a1a1a" stroke="url(#primaryGradient)" strokeWidth="2" filter="url(#glow)"/>
      
      {/* Pantalla del smartphone */}
      <rect x="160" y="100" width="80" height="140" rx="10" fill="#000" />
      
      {/* Interfaz de la app */}
      <rect x="170" y="110" width="60" height="8" rx="4" fill="url(#primaryGradient)" opacity="0.8" />
      <rect x="170" y="125" width="40" height="6" rx="3" fill="url(#accentGradient)" opacity="0.6" />
      
      {/* Productos apetitosos en pantalla */}
      {/* Tarjeta de fresas */}
      <rect x="170" y="140" width="60" height="35" rx="8" fill="url(#primaryGradient)" opacity="0.9" />
      <circle cx="185" cy="155" r="5" fill="#ff4444"/>
      <circle cx="190" cy="150" r="3" fill="#ff6666"/>
      <circle cx="195" cy="155" r="4" fill="#ff5555"/>
      <text x="210" y="155" fontSize="8" fill="white" fontWeight="bold">-60%</text>
      <text x="175" y="170" fontSize="6" fill="white">Fresas</text>
      
      {/* Tarjeta de pan */}
      <rect x="170" y="180" width="60" height="35" rx="8" fill="url(#accentGradient)" opacity="0.9" />
      <ellipse cx="190" cy="195" rx="12" ry="6" fill="#d4a574"/>
      <ellipse cx="185" cy="192" rx="2" ry="1" fill="#e6b888"/>
      <ellipse cx="195" cy="192" rx="2" ry="1" fill="#e6b888"/>
      <text x="210" y="195" fontSize="8" fill="white" fontWeight="bold">-40%</text>
      <text x="175" y="210" fontSize="6" fill="white">Pan</text>
      
      {/* Comida apetitosa flotante */}
      {/* Pizza slice */}
      <g>
        <circle cx="80" cy="200" r="20" fill="url(#primaryGradient)" opacity="0.8" filter="url(#glow)">
          <animateTransform
            attributeName="transform"
            type="translate"
            values="0,0; 0,-10; 0,0"
            dur="3s"
            repeatCount="indefinite"
          />
        </circle>
        <path d="M 70 200 Q 80 185 90 200 L 80 210 Z" fill="#ff6b35"/>
        <circle cx="75" cy="195" r="2" fill="#ff0000"/>
        <circle cx="85" cy="197" r="1.5" fill="#ffff00"/>
        <text x="80" y="235" textAnchor="middle" fill="white" fontSize="10" fontWeight="bold">-50%</text>
      </g>
      
      {/* Hamburger */}
      <g>
        <circle cx="320" cy="250" r="18" fill="url(#accentGradient)" opacity="0.8" filter="url(#glow)">
          <animateTransform
            attributeName="transform"
            type="translate"
            values="0,0; 5,0; 0,0"
            dur="2.5s"
            repeatCount="indefinite"
          />
        </circle>
        <ellipse cx="320" cy="245" rx="10" ry="3" fill="#d4a574"/>
        <rect x="312" y="248" width="16" height="3" fill="#8b4513"/>
        <rect x="312" y="252" width="16" height="2" fill="#228b22"/>
        <ellipse cx="320" cy="255" rx="10" ry="3" fill="#d4a574"/>
        <text x="320" y="275" textAnchor="middle" fill="white" fontSize="10" fontWeight="bold">-35%</text>
      </g>
      
      {/* Ice cream */}
      <g>
        <circle cx="120" cy="320" r="15" fill="#5DD9C4" opacity="0.8" filter="url(#glow)">
          <animateTransform
            attributeName="transform"
            type="translate"
            values="0,0; -5,5; 0,0"
            dur="4s"
            repeatCount="indefinite"
          />
        </circle>
        <ellipse cx="120" cy="315" rx="6" ry="8" fill="#ffb6c1"/>
        <ellipse cx="120" cy="310" rx="5" ry="6" fill="#87ceeb"/>
        <rect x="118" y="320" width="4" height="8" fill="#deb887"/>
        <text x="120" y="345" textAnchor="middle" fill="white" fontSize="10" fontWeight="bold">-25%</text>
      </g>
      
      {/* Donut */}
      <g>
        <circle cx="60" cy="150" r="12" fill="url(#primaryGradient)" opacity="0.7" filter="url(#glow)">
          <animateTransform
            attributeName="transform"
            type="rotate"
            values="0 60 150; 360 60 150"
            dur="6s"
            repeatCount="indefinite"
          />
        </circle>
        <circle cx="60" cy="150" r="8" fill="#deb887"/>
        <circle cx="60" cy="150" r="3" fill="transparent"/>
        <circle cx="57" cy="147" r="1" fill="#ff69b4"/>
        <circle cx="63" cy="148" r="1" fill="#00ff00"/>
        <circle cx="59" cy="153" r="1" fill="#ffff00"/>
        <text x="60" y="175" textAnchor="middle" fill="white" fontSize="9" fontWeight="bold">-45%</text>
      </g>
      
      {/* Efectos de partículas */}
      <circle cx="60" cy="120" r="3" fill="url(#primaryGradient)" opacity="0.6">
        <animate attributeName="opacity" values="0.6;0.2;0.6" dur="2s" repeatCount="indefinite"/>
      </circle>
      <circle cx="340" cy="100" r="2" fill="url(#accentGradient)" opacity="0.5">
        <animate attributeName="opacity" values="0.5;0.1;0.5" dur="1.5s" repeatCount="indefinite"/>
      </circle>
      <circle cx="300" cy="320" r="4" fill="#5DD9C4" opacity="0.7">
        <animate attributeName="opacity" values="0.7;0.3;0.7" dur="3s" repeatCount="indefinite"/>
      </circle>
      
      {/* Ondas de señal */}
      <circle cx="200" cy="60" r="15" fill="none" stroke="url(#primaryGradient)" strokeWidth="2" opacity="0.4">
        <animate attributeName="r" values="15;25;15" dur="2s" repeatCount="indefinite"/>
        <animate attributeName="opacity" values="0.4;0.1;0.4" dur="2s" repeatCount="indefinite"/>
      </circle>
      <circle cx="200" cy="60" r="20" fill="none" stroke="url(#accentGradient)" strokeWidth="1" opacity="0.3">
        <animate attributeName="r" values="20;30;20" dur="2s" repeatCount="indefinite"/>
        <animate attributeName="opacity" values="0.3;0.05;0.3" dur="2s" repeatCount="indefinite"/>
      </circle>
      
      {/* Texto futurista */}
      <text x="200" y="350" textAnchor="middle" fill="url(#primaryGradient)" fontSize="18" fontWeight="bold" opacity="0.8">
        DESCUENTRO
      </text>
      <text x="200" y="370" textAnchor="middle" fill="#5DD9C4" fontSize="12" opacity="0.6">
        EL FUTURO DE LAS OFERTAS
      </text>
    </svg>
  );
};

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
      <section className="py-16 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-left">
              <h1 className="text-5xl md:text-6xl font-bold text-neutral mb-6 font-poppins leading-tight">
                Encuentra las mejores <span className="text-primary">ofertas</span> cerca de ti
              </h1>
              <p className="text-xl text-gray-600 mb-8 max-w-xl">
                Descubre productos próximos a vencer con grandes descuentos. Ahorra dinero mientras ayudas a reducir el desperdicio.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/map">
                  <Button size="lg" className="gradient-primary text-white font-semibold hover:scale-105 transition-transform">
                    <MapPin className="w-5 h-5 mr-2" />
                    Explorar Ofertas Cerca
                  </Button>
                </Link>
                <Link href="/supplier-dashboard">
                  <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white hover:scale-105 transition-all">
                    <Store className="w-5 h-5 mr-2" />
                    Soy Comercio
                  </Button>
                </Link>
              </div>
            </div>
            <div className="flex justify-center">
              <div className="relative">
                <FuturisticHeroImage />
                <div className="absolute -top-4 -right-4 w-20 h-20 bg-accent rounded-full blur-xl opacity-50 animate-pulse"></div>
                <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-secondary rounded-full blur-lg opacity-40 animate-pulse delay-1000"></div>
              </div>
            </div>
          </div>
          
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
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
      <section className="py-16 px-4 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,107,53,0.1),transparent_70%)]"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-4xl font-bold text-neutral font-poppins mb-2">Ofertas en Vivo</h2>
              <p className="text-lg text-gray-600">Descubre las mejores ofertas actualizadas en tiempo real</p>
            </div>
            <div className="flex items-center space-x-4">
              <Select>
                <SelectTrigger className="w-48 hover:shadow-lg transition-shadow">
                  <SelectValue placeholder="Todos los productos" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos los productos</SelectItem>
                  <SelectItem value="food">Alimentos</SelectItem>
                  <SelectItem value="cosmetics">Cosméticos</SelectItem>
                  <SelectItem value="medicine">Medicamentos</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white hover:scale-105 transition-all shadow-lg">
                <Filter className="w-4 h-4 mr-2" />
                Filtros
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockDeals.map((deal, index) => (
              <div
                key={deal.id}
                className="group relative transform hover:scale-105 transition-all duration-300"
                style={{
                  animationDelay: `${index * 0.1}s`,
                  animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-lg blur opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <DealCard
                  product={deal}
                  supplier={mockSuppliers[index]}
                  onCreateAlert={() => {
                    // Handle create alert
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-br from-neutral via-gray-900 to-black text-white py-12 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(255,107,53,0.1),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(93,217,196,0.1),transparent_50%)]"></div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center shadow-lg">
                  <ShoppingCart className="text-white w-5 h-5" />
                </div>
                <div>
                  <span className="text-2xl font-bold font-poppins bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                    Descuentro
                  </span>
                  <p className="text-sm text-gray-400">El futuro de las ofertas</p>
                </div>
              </div>
              <p className="text-gray-300 mb-6 max-w-md">
                Encuentra las mejores ofertas y ayuda a reducir el desperdicio de alimentos. 
                Conectamos comunidades con comercios locales para un consumo más inteligente.
              </p>
              <div className="flex space-x-4">
                <Button className="gradient-primary hover:scale-105 transition-all shadow-lg">
                  <MapPin className="w-4 h-4 mr-2" />
                  Explorar Ahora
                </Button>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4 text-lg">Para Usuarios</h4>
              <ul className="space-y-3 text-gray-400">
                <li><a href="#" className="hover:text-primary transition-colors flex items-center group">
                  <span className="group-hover:translate-x-1 transition-transform">Cómo funciona</span>
                </a></li>
                <li><a href="#" className="hover:text-primary transition-colors flex items-center group">
                  <span className="group-hover:translate-x-1 transition-transform">Descargar app</span>
                </a></li>
                <li><a href="#" className="hover:text-primary transition-colors flex items-center group">
                  <span className="group-hover:translate-x-1 transition-transform">Soporte</span>
                </a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4 text-lg">Para Comercios</h4>
              <ul className="space-y-3 text-gray-400">
                <li><a href="#" className="hover:text-secondary transition-colors flex items-center group">
                  <span className="group-hover:translate-x-1 transition-transform">Únete a nosotros</span>
                </a></li>
                <li><a href="#" className="hover:text-secondary transition-colors flex items-center group">
                  <span className="group-hover:translate-x-1 transition-transform">Dashboard</span>
                </a></li>
                <li><a href="#" className="hover:text-secondary transition-colors flex items-center group">
                  <span className="group-hover:translate-x-1 transition-transform">Precios</span>
                </a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-700/50 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              &copy; 2024 Descuentro. Todos los derechos reservados.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">Privacidad</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">Términos</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">Cookies</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
