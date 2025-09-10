import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { 
  Users, 
  Car, 
  Wrench, 
  Package, 
  History, 
  LogOut, 
  Shield, 
  ChefHat,
  BarChart3
} from 'lucide-react';
import { getCurrentUser, logout } from '@/lib/api';
import { User } from '@/types';
import Login from '@/components/Login';
import UserManagement from '@/components/UserManagement';
import VehicleList from '@/components/VehicleList';
import RepairList from '@/components/RepairList';
import PartsManagement from '@/components/PartsManagement';
import RepairHistory from '@/components/RepairHistory';

export default function Index() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState('vehicles');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const user = getCurrentUser();
    setCurrentUser(user);
    setLoading(false);
  }, []);

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    setActiveTab('vehicles');
  };

  const handleLogout = async () => {
    await logout();
    setCurrentUser(null);
    setActiveTab('vehicles');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">Chargement...</div>
      </div>
    );
  }

  if (!currentUser) {
    return <Login onLogin={handleLogin} />;
  }

  // Define available tabs based on user role
  const getAvailableTabs = () => {
    const baseTabs = [
      { id: 'vehicles', label: 'Véhicules', icon: Car },
      { id: 'repairs', label: 'Réparations', icon: Wrench },
      { id: 'history', label: 'Historique', icon: History }
    ];

    // Only ADMINs can access Parts Management and User Management
    if (currentUser.role === 'ADMIN') {
      baseTabs.push(
        { id: 'parts', label: 'Pièces', icon: Package },
        { id: 'users', label: 'Utilisateurs', icon: Users }
      );
    }

    return baseTabs;
  };

  const availableTabs = getAvailableTabs();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Car className="w-8 h-8 text-blue-600" />
                <div>
                  <h1 className="text-xl font-bold text-gray-900">Fleet Manager</h1>
                  <p className="text-xs text-gray-600">Algérie Télécom</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                {currentUser.role === 'ADMIN' ? (
                  <Shield className="w-5 h-5 text-red-600" />
                ) : (
                  <ChefHat className="w-5 h-5 text-blue-600" />
                )}
                <div className="text-right">
                  <div className="text-sm font-medium text-gray-900">{currentUser.nom}</div>
                  <div className="text-xs text-gray-600">{currentUser.email}</div>
                </div>
                <Badge variant={currentUser.role === 'ADMIN' ? 'destructive' : 'default'}>
                  {currentUser.role}
                </Badge>
              </div>
              
              <Button variant="outline" size="sm" onClick={handleLogout}>
                <LogOut className="w-4 h-4 mr-2" />
                Déconnexion
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          {/* Navigation Tabs */}
          <TabsList className="grid w-full grid-cols-3 lg:grid-cols-5 gap-2">
            {availableTabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <TabsTrigger 
                  key={tab.id} 
                  value={tab.id}
                  className="flex items-center space-x-2"
                >
                  <Icon className="w-4 h-4" />
                  <span className="hidden sm:inline">{tab.label}</span>
                </TabsTrigger>
              );
            })}
          </TabsList>

          {/* Tab Contents */}
          <TabsContent value="vehicles" className="space-y-6">
            <VehicleList currentUser={currentUser} />
          </TabsContent>

          <TabsContent value="repairs" className="space-y-6">
            <RepairList currentUser={currentUser} />
          </TabsContent>

          <TabsContent value="history" className="space-y-6">
            <RepairHistory currentUser={currentUser} />
          </TabsContent>

          {/* Parts Management - Only for ADMINs */}
          {currentUser.role === 'ADMIN' && (
            <TabsContent value="parts" className="space-y-6">
              <PartsManagement currentUser={currentUser} />
            </TabsContent>
          )}

          {/* User Management - Only for ADMINs */}
          {currentUser.role === 'ADMIN' && (
            <TabsContent value="users" className="space-y-6">
              <UserManagement currentUser={currentUser} />
            </TabsContent>
          )}
        </Tabs>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex justify-between items-center">
            <div className="text-sm text-gray-600">
              © 2024 Algérie Télécom - Fleet Management System
            </div>
            <div className="text-sm text-gray-600">
              Connecté en tant que: <span className="font-medium">{currentUser.nom}</span> ({currentUser.role})
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}