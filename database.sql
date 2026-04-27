CREATE DATABASE IF NOT EXISTS farmguard;
USE farmguard;

DROP TABLE IF EXISTS drug_usage;
DROP TABLE IF EXISTS animals;
DROP TABLE IF EXISTS antibiotics;
DROP TABLE IF EXISTS farmers;

CREATE TABLE farmers (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  location VARCHAR(150) NOT NULL,
  phone VARCHAR(30) NOT NULL
);

CREATE TABLE animals (
  id INT AUTO_INCREMENT PRIMARY KEY,
  farmer_id INT NOT NULL,
  type VARCHAR(50) NOT NULL,
  age INT NOT NULL,
  weight DECIMAL(6,2) NOT NULL,
  CONSTRAINT fk_animals_farmer FOREIGN KEY (farmer_id) REFERENCES farmers(id) ON DELETE CASCADE
);

CREATE TABLE antibiotics (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  withdrawal_days INT NOT NULL,
  mrl_value DECIMAL(10,4) NOT NULL
);

-- Sample antibiotics with realistic MRL values
INSERT INTO antibiotics (name, withdrawal_days, mrl_value) VALUES
('Oxytetracycline', 7, 0.1000),
('Penicillin G', 3, 0.0040),
('Streptomycin', 14, 0.2000),
('Enrofloxacin', 10, 0.0300),
('Sulfadimidine', 5, 0.1000);

CREATE TABLE drug_usage (
  id INT AUTO_INCREMENT PRIMARY KEY,
  animal_id INT NOT NULL,
  antibiotic_id INT NOT NULL,
  dose VARCHAR(50) NOT NULL,
  date_given DATE NOT NULL,
  safe_date DATE NOT NULL,
  CONSTRAINT fk_drug_usage_animal FOREIGN KEY (animal_id) REFERENCES animals(id) ON DELETE CASCADE,
  CONSTRAINT fk_drug_usage_antibiotic FOREIGN KEY (antibiotic_id) REFERENCES antibiotics(id) ON DELETE CASCADE
);
