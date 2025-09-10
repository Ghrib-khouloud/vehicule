import { User, Vehicle, Repair, Part, RepairPart, FuelRecord, MonthlyVehicleStats } from '@/types';

// Mock API using localStorage for demonstration
// In production, replace with actual API calls to Node.js/Express backend

const STORAGE_KEYS = {
  USERS: 'fleet_users_v2', // Changed to force refresh
  VEHICLES: 'fleet_vehicles_v2',
  REPAIRS: 'fleet_repairs_v2',
  PARTS: 'fleet_parts_v2',
  REPAIR_PARTS: 'fleet_repair_parts_v2',
  FUEL_RECORDS: 'fleet_fuel_records_v2',
  CURRENT_USER: 'fleet_current_user_v2'
} as const;

// Clear old data and force initialization with new credentials
const clearOldData = (): void => {
  const oldKeys = [
    'restaurant_users', 'fleet_vehicles', 'fleet_repairs', 'fleet_parts', 
    'fleet_repair_parts', 'fleet_fuel_records', 'restaurant_current_user'
  ];
  oldKeys.forEach(key => localStorage.removeItem(key));
};

// Initialize mock data with algerietelecom.com credentials as requested
const initializeMockData = (): void => {
  clearOldData(); // Clear old data first
  
  if (!localStorage.getItem(STORAGE_KEYS.USERS)) {
    const mockUsers: User[] = [
      { id_utilisateur: 1, nom: 'Fleet Admin', email: 'admin@algerietelecom.com', mot_de_passe: 'Admin123!', role: 'ADMIN' },
      { id_utilisateur: 2, nom: 'Head Chef', email: 'chef1@algerietelecom.com', mot_de_passe: 'Chef123!', role: 'CHEF' },
      { id_utilisateur: 3, nom: 'Sous Chef', email: 'chef2@algerietelecom.com', mot_de_passe: 'Chef456!', role: 'CHEF' }
    ];
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(mockUsers));
  }

  if (!localStorage.getItem(STORAGE_KEYS.VEHICLES)) {
    const mockVehicles: Vehicle[] = [
      { 
        id_vehicule: 1, 
        marque: 'Renault', 
        modele: 'Master', 
        responsable_id: 2,
        index_debut_mois: 45000,
        index_fin_mois: 47500,
        total_carburant_prix: 1250.50,
        total_maintenance_prix: 850.75
      },
      { 
        id_vehicule: 2, 
        marque: 'Peugeot', 
        modele: 'Partner', 
        responsable_id: 2,
        index_debut_mois: 32000,
        index_fin_mois: 33800,
        total_carburant_prix: 980.25,
        total_maintenance_prix: 420.30
      },
      { 
        id_vehicule: 3, 
        marque: 'Ford', 
        modele: 'Transit', 
        responsable_id: 3,
        index_debut_mois: 28000,
        index_fin_mois: 30200,
        total_carburant_prix: 1150.80,
        total_maintenance_prix: 650.90
      },
      { 
        id_vehicule: 4, 
        marque: 'Mercedes', 
        modele: 'Sprinter', 
        responsable_id: 3,
        index_debut_mois: 55000,
        index_fin_mois: 57800,
        total_carburant_prix: 1480.60,
        total_maintenance_prix: 1200.45
      }
    ];
    localStorage.setItem(STORAGE_KEYS.VEHICLES, JSON.stringify(mockVehicles));
  }

  if (!localStorage.getItem(STORAGE_KEYS.PARTS)) {
    const mockParts: Part[] = [
      { id_piece: 1, nom: 'Plaquettes de frein', reference: 'PLQ001', prix_unitaire: 45.50, stock_actuel: 25, stock_minimum: 5 },
      { id_piece: 2, nom: 'Filtre à huile', reference: 'FLT002', prix_unitaire: 12.30, stock_actuel: 50, stock_minimum: 10 },
      { id_piece: 3, nom: 'Pneu avant', reference: 'PNE003', prix_unitaire: 85.00, stock_actuel: 8, stock_minimum: 4 },
      { id_piece: 4, nom: 'Batterie', reference: 'BAT004', prix_unitaire: 120.00, stock_actuel: 15, stock_minimum: 3 },
      { id_piece: 5, nom: 'Amortisseur', reference: 'AMO005', prix_unitaire: 95.75, stock_actuel: 12, stock_minimum: 2 }
    ];
    localStorage.setItem(STORAGE_KEYS.PARTS, JSON.stringify(mockParts));
  }

  if (!localStorage.getItem(STORAGE_KEYS.REPAIRS)) {
    const mockRepairs: Repair[] = [
      { 
        id_reparation: 1, 
        date_reparation: '2024-01-15', 
        description: 'Changement plaquettes de frein avant', 
        vehicule_id: 1,
        cout_total: 91.00,
        statut: 'COMPLETED',
        created_by: 2
      },
      { 
        id_reparation: 2, 
        date_reparation: '2024-01-20', 
        description: 'Vidange moteur et changement filtre', 
        vehicule_id: 2,
        cout_total: 45.30,
        statut: 'COMPLETED',
        created_by: 2
      },
      { 
        id_reparation: 3, 
        date_reparation: '2024-02-05', 
        description: 'Remplacement batterie', 
        vehicule_id: 4,
        cout_total: 120.00,
        statut: 'PLANNED',
        created_by: 3
      }
    ];
    localStorage.setItem(STORAGE_KEYS.REPAIRS, JSON.stringify(mockRepairs));
  }

  if (!localStorage.getItem(STORAGE_KEYS.REPAIR_PARTS)) {
    const mockRepairParts: RepairPart[] = [
      { reparation_id: 1, piece_id: 1, quantite: 2, prix_unitaire_utilise: 45.50 },
      { reparation_id: 2, piece_id: 2, quantite: 1, prix_unitaire_utilise: 12.30 },
      { reparation_id: 3, piece_id: 4, quantite: 1, prix_unitaire_utilise: 120.00 }
    ];
    localStorage.setItem(STORAGE_KEYS.REPAIR_PARTS, JSON.stringify(mockRepairParts));
  }

  if (!localStorage.getItem(STORAGE_KEYS.FUEL_RECORDS)) {
    const mockFuelRecords: FuelRecord[] = [
      { id_carburant: 1, vehicule_id: 1, date_ravitaillement: '2024-01-10', quantite_litres: 65, prix_unitaire: 1.45, prix_total: 94.25, kilometrage: 45500, created_by: 2 },
      { id_carburant: 2, vehicule_id: 1, date_ravitaillement: '2024-01-25', quantite_litres: 70, prix_unitaire: 1.48, prix_total: 103.60, kilometrage: 46200, created_by: 2 },
      { id_carburant: 3, vehicule_id: 2, date_ravitaillement: '2024-01-12', quantite_litres: 45, prix_unitaire: 1.45, prix_total: 65.25, kilometrage: 32500, created_by: 2 },
      { id_carburant: 4, vehicule_id: 3, date_ravitaillement: '2024-01-15', quantite_litres: 80, prix_unitaire: 1.47, prix_total: 117.60, kilometrage: 28800, created_by: 3 }
    ];
    localStorage.setItem(STORAGE_KEYS.FUEL_RECORDS, JSON.stringify(mockFuelRecords));
  }
};

// Authentication with improved input handling and error messages
export const login = async (email: string, password: string): Promise<User | null> => {
  initializeMockData();
  
  // Normalize input - trim whitespace and convert email to lowercase
  const normalizedEmail = email.trim().toLowerCase();
  const normalizedPassword = password.trim();
  
  const users: User[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || '[]');
  
  // Find user with case-insensitive email matching
  const user = users.find(u => u.email.toLowerCase() === normalizedEmail && u.mot_de_passe === normalizedPassword);
  
  if (user) {
    localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
    return user;
  }
  return null;
};

export const logout = async (): Promise<void> => {
  localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
};

export const getCurrentUser = (): User | null => {
  const userStr = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
  return userStr ? JSON.parse(userStr) : null;
};

// Users
export const getUsers = async (): Promise<User[]> => {
  initializeMockData();
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || '[]');
};

export const createUser = async (userData: Omit<User, 'id_utilisateur'>): Promise<User> => {
  const users: User[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || '[]');
  const newUser: User = {
    ...userData,
    id_utilisateur: Math.max(...users.map(u => u.id_utilisateur)) + 1
  };
  users.push(newUser);
  localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
  return newUser;
};

export const updateUser = async (userId: number, userData: Partial<User>): Promise<User | null> => {
  const users: User[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || '[]');
  const index = users.findIndex(u => u.id_utilisateur === userId);
  
  if (index !== -1) {
    users[index] = { ...users[index], ...userData };
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
    return users[index];
  }
  return null;
};

export const deleteUser = async (userId: number): Promise<void> => {
  const users: User[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || '[]');
  const filteredUsers = users.filter(u => u.id_utilisateur !== userId);
  localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(filteredUsers));
};

// Vehicles - CHEFs can only see and modify their own vehicles
export const getVehicles = async (userId?: number, userRole?: string): Promise<Vehicle[]> => {
  initializeMockData();
  const vehicles: Vehicle[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.VEHICLES) || '[]');
  const users: User[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || '[]');
  
  // Add responsable name to vehicles
  const vehiclesWithResponsable = vehicles.map(v => ({
    ...v,
    responsable_nom: users.find(u => u.id_utilisateur === v.responsable_id)?.nom || 'Unknown'
  }));

  // Filter vehicles based on user role
  if (userRole === 'CHEF' && userId) {
    // CHEFs can only see vehicles they are responsible for
    return vehiclesWithResponsable.filter(v => v.responsable_id === userId);
  }
  
  // ADMINs can see all vehicles
  return vehiclesWithResponsable;
};

export const createVehicle = async (vehicleData: Omit<Vehicle, 'id_vehicule'>): Promise<Vehicle> => {
  const vehicles: Vehicle[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.VEHICLES) || '[]');
  const newVehicle: Vehicle = {
    ...vehicleData,
    id_vehicule: Math.max(...vehicles.map(v => v.id_vehicule), 0) + 1,
    index_debut_mois: vehicleData.index_debut_mois || 0,
    index_fin_mois: vehicleData.index_fin_mois || 0,
    total_carburant_prix: vehicleData.total_carburant_prix || 0,
    total_maintenance_prix: vehicleData.total_maintenance_prix || 0
  };
  vehicles.push(newVehicle);
  localStorage.setItem(STORAGE_KEYS.VEHICLES, JSON.stringify(vehicles));
  return newVehicle;
};

export const updateVehicle = async (vehicleId: number, vehicleData: Partial<Vehicle>, userId?: number, userRole?: string): Promise<Vehicle | null> => {
  const vehicles: Vehicle[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.VEHICLES) || '[]');
  const index = vehicles.findIndex(v => v.id_vehicule === vehicleId);
  
  if (index !== -1) {
    const vehicle = vehicles[index];
    
    // Check permissions: CHEFs can only modify their own vehicles
    if (userRole === 'CHEF' && userId && vehicle.responsable_id !== userId) {
      throw new Error('Unauthorized: You can only modify your own vehicles');
    }
    
    // For CHEFs, restrict which fields can be updated
    if (userRole === 'CHEF') {
      const allowedFields: (keyof Vehicle)[] = ['index_debut_mois', 'index_fin_mois'];
      const filteredData: Partial<Vehicle> = {};
      
      Object.keys(vehicleData).forEach(key => {
        if (allowedFields.includes(key as keyof Vehicle)) {
          (filteredData as Record<string, unknown>)[key] = (vehicleData as Record<string, unknown>)[key];
        }
      });
      
      vehicles[index] = { ...vehicles[index], ...filteredData };
    } else {
      // ADMINs can update all fields
      vehicles[index] = { ...vehicles[index], ...vehicleData };
    }
    
    localStorage.setItem(STORAGE_KEYS.VEHICLES, JSON.stringify(vehicles));
    return vehicles[index];
  }
  return null;
};

// Repairs
export const getRepairs = async (userId?: number, userRole?: string): Promise<Repair[]> => {
  initializeMockData();
  const repairs: Repair[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.REPAIRS) || '[]');
  const vehicles: Vehicle[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.VEHICLES) || '[]');
  const users: User[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || '[]');
  const repairParts: RepairPart[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.REPAIR_PARTS) || '[]');
  const parts: Part[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.PARTS) || '[]');
  
  return repairs.map(r => ({
    ...r,
    vehicule_info: vehicles.find(v => v.id_vehicule === r.vehicule_id)?.marque + ' ' + 
                   vehicles.find(v => v.id_vehicule === r.vehicule_id)?.modele || 'Unknown',
    created_by_name: users.find(u => u.id_utilisateur === r.created_by)?.nom || 'Unknown',
    pieces: repairParts
      .filter(rp => rp.reparation_id === r.id_reparation)
      .map(rp => ({
        ...rp,
        piece_nom: parts.find(p => p.id_piece === rp.piece_id)?.nom || 'Unknown',
        piece_reference: parts.find(p => p.id_piece === rp.piece_id)?.reference || 'Unknown'
      }))
  }));
};

// CHEFs can create repairs but cannot specify status (always PLANNED)
export const createRepair = async (repairData: Omit<Repair, 'id_reparation'>, selectedParts?: { piece_id: number; quantite: number }[], userRole?: string): Promise<Repair> => {
  const repairs: Repair[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.REPAIRS) || '[]');
  const parts: Part[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.PARTS) || '[]');
  const repairParts: RepairPart[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.REPAIR_PARTS) || '[]');
  
  const newRepair: Repair = {
    ...repairData,
    id_reparation: Math.max(...repairs.map(r => r.id_reparation), 0) + 1,
    // CHEFs can only create repairs with PLANNED status, ADMINs can specify status
    statut: userRole === 'CHEF' ? 'PLANNED' : (repairData.statut || 'PLANNED'),
    cout_total: 0
  };

  // Calculate total cost if parts are selected
  if (selectedParts && selectedParts.length > 0) {
    let totalCost = 0;
    selectedParts.forEach(sp => {
      const part = parts.find(p => p.id_piece === sp.piece_id);
      if (part && part.prix_unitaire) {
        totalCost += part.prix_unitaire * sp.quantite;
        
        // Add to repair parts
        repairParts.push({
          reparation_id: newRepair.id_reparation,
          piece_id: sp.piece_id,
          quantite: sp.quantite,
          prix_unitaire_utilise: part.prix_unitaire
        });
      }
    });
    newRepair.cout_total = totalCost;
  }

  repairs.push(newRepair);
  localStorage.setItem(STORAGE_KEYS.REPAIRS, JSON.stringify(repairs));
  localStorage.setItem(STORAGE_KEYS.REPAIR_PARTS, JSON.stringify(repairParts));
  
  return newRepair;
};

export const updateRepair = async (repairId: number, repairData: Partial<Repair>): Promise<Repair | null> => {
  const repairs: Repair[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.REPAIRS) || '[]');
  const index = repairs.findIndex(r => r.id_reparation === repairId);
  
  if (index !== -1) {
    repairs[index] = { ...repairs[index], ...repairData };
    localStorage.setItem(STORAGE_KEYS.REPAIRS, JSON.stringify(repairs));
    return repairs[index];
  }
  return null;
};

// Get completed repairs only (for history page)
export const getCompletedRepairs = async (): Promise<Repair[]> => {
  const allRepairs = await getRepairs();
  return allRepairs.filter(repair => repair.statut === 'COMPLETED');
};

// Parts
export const getParts = async (): Promise<Part[]> => {
  initializeMockData();
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.PARTS) || '[]');
};

export const createPart = async (partData: Omit<Part, 'id_piece'>): Promise<Part> => {
  const parts: Part[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.PARTS) || '[]');
  const newPart: Part = {
    ...partData,
    id_piece: Math.max(...parts.map(p => p.id_piece), 0) + 1
  };
  parts.push(newPart);
  localStorage.setItem(STORAGE_KEYS.PARTS, JSON.stringify(parts));
  return newPart;
};

export const updatePart = async (partId: number, partData: Partial<Part>): Promise<Part | null> => {
  const parts: Part[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.PARTS) || '[]');
  const index = parts.findIndex(p => p.id_piece === partId);
  
  if (index !== -1) {
    parts[index] = { ...parts[index], ...partData };
    localStorage.setItem(STORAGE_KEYS.PARTS, JSON.stringify(parts));
    return parts[index];
  }
  return null;
};

// Fuel Records
export const getFuelRecords = async (vehicleId?: number): Promise<FuelRecord[]> => {
  initializeMockData();
  const fuelRecords: FuelRecord[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.FUEL_RECORDS) || '[]');
  
  if (vehicleId) {
    return fuelRecords.filter(fr => fr.vehicule_id === vehicleId);
  }
  
  return fuelRecords;
};

export const createFuelRecord = async (fuelData: Omit<FuelRecord, 'id_carburant'>): Promise<FuelRecord> => {
  const fuelRecords: FuelRecord[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.FUEL_RECORDS) || '[]');
  const newFuelRecord: FuelRecord = {
    ...fuelData,
    id_carburant: Math.max(...fuelRecords.map(fr => fr.id_carburant), 0) + 1
  };
  fuelRecords.push(newFuelRecord);
  localStorage.setItem(STORAGE_KEYS.FUEL_RECORDS, JSON.stringify(fuelRecords));
  return newFuelRecord;
};

// Monthly Statistics
export const getMonthlyVehicleStats = async (year?: number, month?: number, vehicleId?: number): Promise<MonthlyVehicleStats[]> => {
  const repairs = await getCompletedRepairs(); // Only show completed repairs in stats
  const fuelRecords = await getFuelRecords();
  const vehicles = await getVehicles();
  
  const stats: MonthlyVehicleStats[] = [];
  
  vehicles.forEach(vehicle => {
    const vehicleRepairs = repairs.filter(r => r.vehicule_id === vehicle.id_vehicule);
    const vehicleFuel = fuelRecords.filter(fr => fr.vehicule_id === vehicle.id_vehicule);
    
    // Group by month/year
    const monthlyData: { [key: string]: MonthlyVehicleStats } = {};
    
    vehicleRepairs.forEach(repair => {
      const date = new Date(repair.date_reparation);
      const key = `${date.getFullYear()}-${date.getMonth() + 1}`;
      
      if (!monthlyData[key]) {
        monthlyData[key] = {
          vehicule_id: vehicle.id_vehicule,
          vehicule_info: `${vehicle.marque} ${vehicle.modele}`,
          mois: date.getMonth() + 1,
          annee: date.getFullYear(),
          total_reparations: 0,
          cout_total_reparations: 0,
          total_carburant: 0,
          cout_total_carburant: 0,
          kilometrage_debut: vehicle.index_debut_mois,
          kilometrage_fin: vehicle.index_fin_mois
        };
      }
      
      monthlyData[key].total_reparations++;
      monthlyData[key].cout_total_reparations += repair.cout_total || 0;
    });
    
    vehicleFuel.forEach(fuel => {
      const date = new Date(fuel.date_ravitaillement);
      const key = `${date.getFullYear()}-${date.getMonth() + 1}`;
      
      if (!monthlyData[key]) {
        monthlyData[key] = {
          vehicule_id: vehicle.id_vehicule,
          vehicule_info: `${vehicle.marque} ${vehicle.modele}`,
          mois: date.getMonth() + 1,
          annee: date.getFullYear(),
          total_reparations: 0,
          cout_total_reparations: 0,
          total_carburant: 0,
          cout_total_carburant: 0,
          kilometrage_debut: vehicle.index_debut_mois,
          kilometrage_fin: vehicle.index_fin_mois
        };
      }
      
      monthlyData[key].total_carburant += fuel.quantite_litres;
      monthlyData[key].cout_total_carburant += fuel.prix_total;
    });
    
    Object.values(monthlyData).forEach(stat => {
      // Apply filters
      if (year && stat.annee !== year) return;
      if (month && stat.mois !== month) return;
      if (vehicleId && stat.vehicule_id !== vehicleId) return;
      
      stats.push(stat);
    });
  });
  
  return stats.sort((a, b) => {
    if (a.annee !== b.annee) return b.annee - a.annee;
    if (a.mois !== b.mois) return b.mois - a.mois;
    return a.vehicule_info.localeCompare(b.vehicule_info);
  });
};