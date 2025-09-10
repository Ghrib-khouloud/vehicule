import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();

const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '3306'),
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'fleet_management',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  acquireTimeout: 60000,
  timeout: 60000,
  reconnect: true
};

// Create connection pool
export const pool = mysql.createPool(dbConfig);

// Test database connection
export const testConnection = async (): Promise<boolean> => {
  try {
    const connection = await pool.getConnection();
    await connection.ping();
    connection.release();
    console.log('✅ Database connected successfully');
    return true;
  } catch (error) {
    console.error('❌ Database connection failed:', error);
    return false;
  }
};

// Initialize database schema
export const initializeDatabase = async (): Promise<void> => {
  try {
    const connection = await pool.getConnection();
    
    // Create tables
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS UTILISATEUR (
        id_utilisateur INT PRIMARY KEY AUTO_INCREMENT,
        nom VARCHAR(100) NOT NULL,
        email VARCHAR(100) UNIQUE NOT NULL,
        mot_de_passe VARCHAR(255) NOT NULL,
        role ENUM('ADMIN', 'CHEF') NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        is_active BOOLEAN DEFAULT TRUE,
        last_login TIMESTAMP NULL,
        INDEX idx_email (email),
        INDEX idx_role (role),
        INDEX idx_active (is_active)
      )
    `);

    await connection.execute(`
      CREATE TABLE IF NOT EXISTS VEHICULE (
        id_vehicule INT PRIMARY KEY AUTO_INCREMENT,
        marque VARCHAR(100) NOT NULL,
        modele VARCHAR(100) NOT NULL,
        annee YEAR,
        vin VARCHAR(17) UNIQUE,
        numero_plaque VARCHAR(20),
        responsable_id INT NOT NULL,
        statut ENUM('ACTIVE', 'MAINTENANCE', 'RETIRED') DEFAULT 'ACTIVE',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        FOREIGN KEY (responsable_id) REFERENCES UTILISATEUR(id_utilisateur),
        INDEX idx_responsable (responsable_id),
        INDEX idx_statut (statut),
        INDEX idx_marque_modele (marque, modele)
      )
    `);

    await connection.execute(`
      CREATE TABLE IF NOT EXISTS REPARATION (
        id_reparation INT PRIMARY KEY AUTO_INCREMENT,
        date_reparation DATE NOT NULL,
        description TEXT,
        cout_total DECIMAL(10,2) DEFAULT 0.00,
        statut ENUM('PLANNED', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED') DEFAULT 'PLANNED',
        vehicule_id INT NOT NULL,
        created_by INT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        completed_at TIMESTAMP NULL,
        FOREIGN KEY (vehicule_id) REFERENCES VEHICULE(id_vehicule),
        FOREIGN KEY (created_by) REFERENCES UTILISATEUR(id_utilisateur),
        INDEX idx_vehicule (vehicule_id),
        INDEX idx_created_by (created_by),
        INDEX idx_statut (statut),
        INDEX idx_date (date_reparation)
      )
    `);

    await connection.execute(`
      CREATE TABLE IF NOT EXISTS PIECE (
        id_piece INT PRIMARY KEY AUTO_INCREMENT,
        nom VARCHAR(100) NOT NULL,
        reference VARCHAR(100) UNIQUE NOT NULL,
        prix_unitaire DECIMAL(10,2) DEFAULT 0.00,
        stock_actuel INT DEFAULT 0,
        stock_minimum INT DEFAULT 5,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        INDEX idx_reference (reference),
        INDEX idx_stock (stock_actuel),
        INDEX idx_low_stock (stock_actuel, stock_minimum)
      )
    `);

    await connection.execute(`
      CREATE TABLE IF NOT EXISTS REPARATION_PIECE (
        reparation_id INT,
        piece_id INT,
        quantite INT NOT NULL DEFAULT 1,
        prix_unitaire_utilise DECIMAL(10,2) DEFAULT 0.00,
        PRIMARY KEY (reparation_id, piece_id),
        FOREIGN KEY (reparation_id) REFERENCES REPARATION(id_reparation) ON DELETE CASCADE,
        FOREIGN KEY (piece_id) REFERENCES PIECE(id_piece),
        INDEX idx_reparation (reparation_id),
        INDEX idx_piece (piece_id)
      )
    `);

    connection.release();
    console.log('✅ Database schema initialized successfully');
  } catch (error) {
    console.error('❌ Database initialization failed:', error);
    throw error;
  }
};

// Seed initial data
export const seedDatabase = async (): Promise<void> => {
  try {
    const connection = await pool.getConnection();
    
    // Check if data already exists
    const [users] = await connection.execute('SELECT COUNT(*) as count FROM UTILISATEUR');
    const userCount = (users as any)[0].count;
    
    if (userCount === 0) {
      // Insert default admin user (password: admin123)
      const bcrypt = require('bcryptjs');
      const hashedPassword = await bcrypt.hash('admin123', 12);
      
      await connection.execute(`
        INSERT INTO UTILISATEUR (nom, email, mot_de_passe, role) VALUES
        ('Administrateur Système', 'admin@fleet.com', ?, 'ADMIN'),
        ('Chef Martin Dubois', 'martin.dubois@fleet.com', ?, 'CHEF'),
        ('Chef Sarah Leroy', 'sarah.leroy@fleet.com', ?, 'CHEF')
      `, [hashedPassword, hashedPassword, hashedPassword]);

      // Insert sample vehicles
      await connection.execute(`
        INSERT INTO VEHICULE (marque, modele, annee, vin, numero_plaque, responsable_id, statut) VALUES
        ('Renault', 'Master', 2022, 'VF1MA000123456789', 'AB-123-CD', 2, 'ACTIVE'),
        ('Peugeot', 'Partner', 2021, 'VF3XXXXXXXXXXXXXXX', 'EF-456-GH', 2, 'ACTIVE'),
        ('Ford', 'Transit', 2023, 'WF0XXXXXXXXXXXXXXX', 'IJ-789-KL', 3, 'ACTIVE'),
        ('Mercedes', 'Sprinter', 2022, 'WDB9060061234567', 'MN-012-OP', 3, 'MAINTENANCE')
      `);

      // Insert sample parts
      await connection.execute(`
        INSERT INTO PIECE (nom, reference, prix_unitaire, stock_actuel, stock_minimum) VALUES
        ('Plaquettes de frein avant', 'PLQ-001', 45.50, 25, 5),
        ('Filtre à huile', 'FLT-002', 12.30, 50, 10),
        ('Pneu 205/55R16', 'PNE-003', 85.00, 8, 4),
        ('Batterie 12V 70Ah', 'BAT-004', 120.00, 15, 3),
        ('Amortisseur avant', 'AMO-005', 95.75, 12, 2)
      `);

      // Insert sample repairs
      await connection.execute(`
        INSERT INTO REPARATION (date_reparation, description, cout_total, statut, vehicule_id, created_by) VALUES
        ('2024-01-15', 'Changement des plaquettes de frein avant', 91.00, 'COMPLETED', 1, 2),
        ('2024-01-20', 'Vidange moteur et changement filtre à huile', 45.30, 'COMPLETED', 2, 2),
        ('2024-02-01', 'Remplacement batterie', 120.00, 'IN_PROGRESS', 4, 3)
      `);

      // Link parts to repairs
      await connection.execute(`
        INSERT INTO REPARATION_PIECE (reparation_id, piece_id, quantite, prix_unitaire_utilise) VALUES
        (1, 1, 2, 45.50),
        (2, 2, 1, 12.30),
        (3, 4, 1, 120.00)
      `);

      console.log('✅ Database seeded with initial data');
    }
    
    connection.release();
  } catch (error) {
    console.error('❌ Database seeding failed:', error);
    throw error;
  }
};