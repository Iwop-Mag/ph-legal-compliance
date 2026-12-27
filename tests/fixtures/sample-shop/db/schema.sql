CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120),
  email VARCHAR(190),
  birthdate DATE,
  civil_status VARCHAR(20),
  password VARCHAR(255),
  ip VARCHAR(45)
);
