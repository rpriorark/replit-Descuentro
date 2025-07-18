import { users, suppliers, products, alerts, purchases, notifications, campaigns, 
         type User, type InsertUser, type Supplier, type InsertSupplier,
         type Product, type InsertProduct, type Alert, type InsertAlert,
         type Purchase, type InsertPurchase, type Notification, type InsertNotification,
         type Campaign, type InsertCampaign } from "@shared/schema";

export interface IStorage {
  // Users
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: number, user: Partial<InsertUser>): Promise<User | undefined>;
  
  // Suppliers
  getSupplier(id: number): Promise<Supplier | undefined>;
  getSupplierByUserId(userId: number): Promise<Supplier | undefined>;
  getAllSuppliers(): Promise<Supplier[]>;
  createSupplier(supplier: InsertSupplier): Promise<Supplier>;
  updateSupplier(id: number, supplier: Partial<InsertSupplier>): Promise<Supplier | undefined>;
  
  // Products
  getProduct(id: number): Promise<Product | undefined>;
  getProductsBySupplierId(supplierId: number): Promise<Product[]>;
  getAllProducts(): Promise<Product[]>;
  getActiveProducts(): Promise<Product[]>;
  createProduct(product: InsertProduct): Promise<Product>;
  updateProduct(id: number, product: Partial<InsertProduct>): Promise<Product | undefined>;
  deleteProduct(id: number): Promise<boolean>;
  
  // Alerts
  getAlert(id: number): Promise<Alert | undefined>;
  getAlertsByUserId(userId: number): Promise<Alert[]>;
  createAlert(alert: InsertAlert): Promise<Alert>;
  updateAlert(id: number, alert: Partial<InsertAlert>): Promise<Alert | undefined>;
  deleteAlert(id: number): Promise<boolean>;
  
  // Purchases
  getPurchase(id: number): Promise<Purchase | undefined>;
  getPurchasesByUserId(userId: number): Promise<Purchase[]>;
  getPurchasesBySupplierId(supplierId: number): Promise<Purchase[]>;
  createPurchase(purchase: InsertPurchase): Promise<Purchase>;
  
  // Notifications
  getNotification(id: number): Promise<Notification | undefined>;
  getNotificationsByUserId(userId: number): Promise<Notification[]>;
  createNotification(notification: InsertNotification): Promise<Notification>;
  markNotificationAsRead(id: number): Promise<boolean>;
  
  // Campaigns
  getCampaign(id: number): Promise<Campaign | undefined>;
  getCampaignsBySupplierId(supplierId: number): Promise<Campaign[]>;
  createCampaign(campaign: InsertCampaign): Promise<Campaign>;
  updateCampaign(id: number, campaign: Partial<InsertCampaign>): Promise<Campaign | undefined>;
  deleteCampaign(id: number): Promise<boolean>;
  
  // Analytics
  getSupplierAnalytics(supplierId: number): Promise<any>;
  getUserAnalytics(userId: number): Promise<any>;
  getPlatformAnalytics(): Promise<any>;
}

export class MemStorage implements IStorage {
  private users: Map<number, User> = new Map();
  private suppliers: Map<number, Supplier> = new Map();
  private products: Map<number, Product> = new Map();
  private alerts: Map<number, Alert> = new Map();
  private purchases: Map<number, Purchase> = new Map();
  private notifications: Map<number, Notification> = new Map();
  private campaigns: Map<number, Campaign> = new Map();
  
  private currentUserId = 1;
  private currentSupplierId = 1;
  private currentProductId = 1;
  private currentAlertId = 1;
  private currentPurchaseId = 1;
  private currentNotificationId = 1;
  private currentCampaignId = 1;

  constructor() {
    this.initializeData();
  }

  private initializeData() {
    // Initialize some sample data
    const adminUser: User = {
      id: this.currentUserId++,
      username: "admin",
      email: "admin@descuentro.com",
      password: "admin123",
      role: "admin",
      preferences: {},
      totalSavings: "0.00",
      createdAt: new Date(),
    };
    this.users.set(adminUser.id, adminUser);

    const supplierUser: User = {
      id: this.currentUserId++,
      username: "supplier1",
      email: "supplier@lopez.com",
      password: "supplier123",
      role: "supplier",
      preferences: {},
      totalSavings: "0.00",
      createdAt: new Date(),
    };
    this.users.set(supplierUser.id, supplierUser);

    const regularUser: User = {
      id: this.currentUserId++,
      username: "maria",
      email: "maria@example.com",
      password: "user123",
      role: "user",
      preferences: { dietary: ["vegano", "sin_lactosa"] },
      totalSavings: "156.80",
      createdAt: new Date(),
    };
    this.users.set(regularUser.id, regularUser);

    const supplier: Supplier = {
      id: this.currentSupplierId++,
      userId: supplierUser.id,
      businessName: "Supermercado López",
      address: "Calle Principal 123, Madrid",
      coordinates: { lat: 40.4168, lng: -3.7038 },
      businessType: "supermercado",
      isActive: true,
      createdAt: new Date(),
    };
    this.suppliers.set(supplier.id, supplier);
  }

  // User methods
  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.username === username);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.email === email);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const user: User = {
      ...insertUser,
      id: this.currentUserId++,
      createdAt: new Date(),
      role: insertUser.role || "user",
      preferences: insertUser.preferences || {},
      totalSavings: insertUser.totalSavings || "0.00",
    };
    this.users.set(user.id, user);
    return user;
  }

  async updateUser(id: number, updateData: Partial<InsertUser>): Promise<User | undefined> {
    const user = this.users.get(id);
    if (!user) return undefined;
    
    const updatedUser = { ...user, ...updateData };
    this.users.set(id, updatedUser);
    return updatedUser;
  }

  // Supplier methods
  async getSupplier(id: number): Promise<Supplier | undefined> {
    return this.suppliers.get(id);
  }

  async getSupplierByUserId(userId: number): Promise<Supplier | undefined> {
    return Array.from(this.suppliers.values()).find(supplier => supplier.userId === userId);
  }

  async getAllSuppliers(): Promise<Supplier[]> {
    return Array.from(this.suppliers.values());
  }

  async createSupplier(insertSupplier: InsertSupplier): Promise<Supplier> {
    const supplier: Supplier = {
      ...insertSupplier,
      id: this.currentSupplierId++,
      createdAt: new Date(),
      userId: insertSupplier.userId || null,
      coordinates: insertSupplier.coordinates || {},
      isActive: insertSupplier.isActive !== undefined ? insertSupplier.isActive : true,
    };
    this.suppliers.set(supplier.id, supplier);
    return supplier;
  }

  async updateSupplier(id: number, updateData: Partial<InsertSupplier>): Promise<Supplier | undefined> {
    const supplier = this.suppliers.get(id);
    if (!supplier) return undefined;
    
    const updatedSupplier = { ...supplier, ...updateData };
    this.suppliers.set(id, updatedSupplier);
    return updatedSupplier;
  }

  // Product methods
  async getProduct(id: number): Promise<Product | undefined> {
    return this.products.get(id);
  }

  async getProductsBySupplierId(supplierId: number): Promise<Product[]> {
    return Array.from(this.products.values()).filter(product => product.supplierId === supplierId);
  }

  async getAllProducts(): Promise<Product[]> {
    return Array.from(this.products.values());
  }

  async getActiveProducts(): Promise<Product[]> {
    return Array.from(this.products.values()).filter(product => product.isActive);
  }

  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    const product: Product = {
      ...insertProduct,
      id: this.currentProductId++,
      createdAt: new Date(),
      supplierId: insertProduct.supplierId || null,
      description: insertProduct.description || null,
      imageUrl: insertProduct.imageUrl || null,
      isActive: insertProduct.isActive !== undefined ? insertProduct.isActive : true,
    };
    this.products.set(product.id, product);
    return product;
  }

  async updateProduct(id: number, updateData: Partial<InsertProduct>): Promise<Product | undefined> {
    const product = this.products.get(id);
    if (!product) return undefined;
    
    const updatedProduct = { ...product, ...updateData };
    this.products.set(id, updatedProduct);
    return updatedProduct;
  }

  async deleteProduct(id: number): Promise<boolean> {
    return this.products.delete(id);
  }

  // Alert methods
  async getAlert(id: number): Promise<Alert | undefined> {
    return this.alerts.get(id);
  }

  async getAlertsByUserId(userId: number): Promise<Alert[]> {
    return Array.from(this.alerts.values()).filter(alert => alert.userId === userId);
  }

  async createAlert(insertAlert: InsertAlert): Promise<Alert> {
    const alert: Alert = {
      ...insertAlert,
      id: this.currentAlertId++,
      createdAt: new Date(),
      userId: insertAlert.userId || null,
      productType: insertAlert.productType || null,
      minDiscount: insertAlert.minDiscount || null,
      maxDistance: insertAlert.maxDistance || null,
      priority: insertAlert.priority || "normal",
      dietaryPreferences: insertAlert.dietaryPreferences || [],
      isActive: insertAlert.isActive !== undefined ? insertAlert.isActive : true,
    };
    this.alerts.set(alert.id, alert);
    return alert;
  }

  async updateAlert(id: number, updateData: Partial<InsertAlert>): Promise<Alert | undefined> {
    const alert = this.alerts.get(id);
    if (!alert) return undefined;
    
    const updatedAlert = { ...alert, ...updateData };
    this.alerts.set(id, updatedAlert);
    return updatedAlert;
  }

  async deleteAlert(id: number): Promise<boolean> {
    return this.alerts.delete(id);
  }

  // Purchase methods
  async getPurchase(id: number): Promise<Purchase | undefined> {
    return this.purchases.get(id);
  }

  async getPurchasesByUserId(userId: number): Promise<Purchase[]> {
    return Array.from(this.purchases.values()).filter(purchase => purchase.userId === userId);
  }

  async getPurchasesBySupplierId(supplierId: number): Promise<Purchase[]> {
    return Array.from(this.purchases.values()).filter(purchase => purchase.supplierId === supplierId);
  }

  async createPurchase(insertPurchase: InsertPurchase): Promise<Purchase> {
    const purchase: Purchase = {
      ...insertPurchase,
      id: this.currentPurchaseId++,
      purchaseDate: new Date(),
      userId: insertPurchase.userId || null,
      productId: insertPurchase.productId || null,
      supplierId: insertPurchase.supplierId || null,
    };
    this.purchases.set(purchase.id, purchase);
    return purchase;
  }

  // Notification methods
  async getNotification(id: number): Promise<Notification | undefined> {
    return this.notifications.get(id);
  }

  async getNotificationsByUserId(userId: number): Promise<Notification[]> {
    return Array.from(this.notifications.values()).filter(notification => notification.userId === userId);
  }

  async createNotification(insertNotification: InsertNotification): Promise<Notification> {
    const notification: Notification = {
      ...insertNotification,
      id: this.currentNotificationId++,
      createdAt: new Date(),
      userId: insertNotification.userId || null,
      isRead: insertNotification.isRead !== undefined ? insertNotification.isRead : false,
    };
    this.notifications.set(notification.id, notification);
    return notification;
  }

  async markNotificationAsRead(id: number): Promise<boolean> {
    const notification = this.notifications.get(id);
    if (!notification) return false;
    
    notification.isRead = true;
    this.notifications.set(id, notification);
    return true;
  }

  // Campaign methods
  async getCampaign(id: number): Promise<Campaign | undefined> {
    return this.campaigns.get(id);
  }

  async getCampaignsBySupplierId(supplierId: number): Promise<Campaign[]> {
    return Array.from(this.campaigns.values()).filter(campaign => campaign.supplierId === supplierId);
  }

  async createCampaign(insertCampaign: InsertCampaign): Promise<Campaign> {
    const campaign: Campaign = {
      ...insertCampaign,
      id: this.currentCampaignId++,
      createdAt: new Date(),
      supplierId: insertCampaign.supplierId || null,
      description: insertCampaign.description || null,
      budget: insertCampaign.budget || null,
      spent: insertCampaign.spent || "0.00",
      impressions: insertCampaign.impressions || 0,
      clicks: insertCampaign.clicks || 0,
      conversions: insertCampaign.conversions || 0,
      isActive: insertCampaign.isActive !== undefined ? insertCampaign.isActive : true,
    };
    this.campaigns.set(campaign.id, campaign);
    return campaign;
  }

  async updateCampaign(id: number, updateData: Partial<InsertCampaign>): Promise<Campaign | undefined> {
    const campaign = this.campaigns.get(id);
    if (!campaign) return undefined;
    
    const updatedCampaign = { ...campaign, ...updateData };
    this.campaigns.set(id, updatedCampaign);
    return updatedCampaign;
  }

  async deleteCampaign(id: number): Promise<boolean> {
    return this.campaigns.delete(id);
  }

  // Analytics methods
  async getSupplierAnalytics(supplierId: number): Promise<any> {
    const products = await this.getProductsBySupplierId(supplierId);
    const purchases = await this.getPurchasesBySupplierId(supplierId);
    
    const totalRevenue = purchases.reduce((sum, purchase) => sum + parseFloat(purchase.paidPrice), 0);
    const totalSavingsProvided = purchases.reduce((sum, purchase) => sum + parseFloat(purchase.savings), 0);
    const totalProductsSold = purchases.reduce((sum, purchase) => sum + purchase.quantity, 0);
    
    return {
      totalRevenue,
      totalSavingsProvided,
      totalProductsSold,
      activeProducts: products.filter(p => p.isActive).length,
      expiringSoon: products.filter(p => {
        const daysDiff = Math.floor((new Date(p.expiryDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
        return daysDiff <= 2 && daysDiff >= 0;
      }).length,
      dailySales: this.generateDailySalesData(purchases),
      topProducts: this.getTopProducts(purchases),
    };
  }

  async getUserAnalytics(userId: number): Promise<any> {
    const purchases = await this.getPurchasesByUserId(userId);
    const alerts = await this.getAlertsByUserId(userId);
    
    const totalSavings = purchases.reduce((sum, purchase) => sum + parseFloat(purchase.savings), 0);
    const totalPurchases = purchases.length;
    const avgSavings = totalPurchases > 0 ? totalSavings / totalPurchases : 0;
    
    return {
      totalSavings,
      totalPurchases,
      avgSavings,
      activeAlerts: alerts.filter(a => a.isActive).length,
      monthlySavings: this.generateMonthlySavingsData(purchases),
      recentPurchases: purchases.slice(-5),
    };
  }

  async getPlatformAnalytics(): Promise<any> {
    const totalUsers = this.users.size;
    const totalSuppliers = this.suppliers.size;
    const totalProducts = this.products.size;
    const totalPurchases = this.purchases.size;
    
    const allPurchases = Array.from(this.purchases.values());
    const totalRevenue = allPurchases.reduce((sum, purchase) => sum + parseFloat(purchase.paidPrice), 0);
    const totalSavings = allPurchases.reduce((sum, purchase) => sum + parseFloat(purchase.savings), 0);
    
    return {
      totalUsers,
      totalSuppliers,
      totalProducts,
      totalPurchases,
      totalRevenue,
      totalSavings,
      activeUsers: Math.floor(totalUsers * 0.6), // Simulate active users
      conversionRate: 0.68,
      avgOrderValue: totalPurchases > 0 ? totalRevenue / totalPurchases : 0,
    };
  }

  private generateDailySalesData(purchases: Purchase[]): any[] {
    const last7Days = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dayPurchases = purchases.filter(p => {
        const purchaseDate = p.purchaseDate ? new Date(p.purchaseDate) : new Date();
        return purchaseDate.toDateString() === date.toDateString();
      });
      
      last7Days.push({
        date: date.toISOString().split('T')[0],
        sales: dayPurchases.reduce((sum, p) => sum + parseFloat(p.paidPrice), 0),
        orders: dayPurchases.length,
      });
    }
    return last7Days;
  }

  private generateMonthlySavingsData(purchases: Purchase[]): any[] {
    const last6Months = [];
    for (let i = 5; i >= 0; i--) {
      const date = new Date();
      date.setMonth(date.getMonth() - i);
      const monthPurchases = purchases.filter(p => {
        const purchaseDate = p.purchaseDate ? new Date(p.purchaseDate) : new Date();
        return purchaseDate.getMonth() === date.getMonth() && 
               purchaseDate.getFullYear() === date.getFullYear();
      });
      
      last6Months.push({
        month: date.toLocaleString('default', { month: 'short' }),
        savings: monthPurchases.reduce((sum, p) => sum + parseFloat(p.savings), 0),
      });
    }
    return last6Months;
  }

  private getTopProducts(purchases: Purchase[]): any[] {
    const productSales = new Map<number, { count: number, revenue: number }>();
    
    purchases.forEach(purchase => {
      const productId = purchase.productId || 0;
      const existing = productSales.get(productId) || { count: 0, revenue: 0 };
      productSales.set(productId, {
        count: existing.count + purchase.quantity,
        revenue: existing.revenue + parseFloat(purchase.paidPrice),
      });
    });
    
    return Array.from(productSales.entries())
      .sort((a, b) => b[1].revenue - a[1].revenue)
      .slice(0, 5)
      .map(([productId, stats]) => ({
        productId,
        ...stats,
      }));
  }
}

export const storage = new MemStorage();
