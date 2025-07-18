import { Link, useLocation } from "wouter";
import { Bell, User, ShoppingCart, Home, Map, AlertTriangle, Store, BarChart3, Settings } from "lucide-react";
import { Button } from "./button";
import { Badge } from "./badge";

interface NavigationProps {
  userRole?: string;
}

export function Navigation({ userRole = "user" }: NavigationProps) {
  const [location] = useLocation();

  const getNavItems = () => {
    const commonItems = [
      { path: "/", label: "Inicio", icon: Home },
      { path: "/map", label: "Mapa", icon: Map },
      { path: "/alerts", label: "Alertas", icon: AlertTriangle },
    ];

    if (userRole === "supplier") {
      return [
        ...commonItems,
        { path: "/supplier-dashboard", label: "Dashboard", icon: BarChart3 },
        { path: "/profile", label: "Perfil", icon: Settings },
      ];
    }

    if (userRole === "admin") {
      return [
        ...commonItems,
        { path: "/admin-dashboard", label: "Admin", icon: BarChart3 },
        { path: "/suppliers", label: "Proveedores", icon: Store },
        { path: "/profile", label: "Perfil", icon: Settings },
      ];
    }

    return [
      ...commonItems,
      { path: "/user-dashboard", label: "Mi Dashboard", icon: BarChart3 },
      { path: "/profile", label: "Perfil", icon: Settings },
    ];
  };

  const navItems = getNavItems();

  return (
    <nav className="glass-effect fixed w-full z-50 px-4 py-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center space-x-2">
          <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center shadow-lg hover:scale-105 transition-transform">
            <ShoppingCart className="text-white w-5 h-5" />
          </div>
          <span className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent font-poppins">Descuentro</span>
        </Link>

        <div className="hidden md:flex items-center space-x-6">
          {navItems.map((item) => (
            <Link key={item.path} href={item.path}>
              <Button
                variant={location === item.path ? "default" : "ghost"}
                className="flex items-center space-x-2"
              >
                <item.icon className="w-4 h-4" />
                <span>{item.label}</span>
              </Button>
            </Link>
          ))}
        </div>

        <div className="flex items-center space-x-4">
          <Button variant="ghost" size="sm" className="relative">
            <Bell className="w-5 h-5" />
            <Badge className="notification-badge">3</Badge>
          </Button>
          <Button variant="ghost" size="sm" className="w-10 h-10 rounded-full">
            <User className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </nav>
  );
}
