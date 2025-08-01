DROP DATABASE IF EXISTS ps_school_manager;

CREATE DATABASE ps_school_manager;

CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    identifiant VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role ENUM('eleve', 'professeur', 'admin', 'super_admin') NOT NULL,
    id_role INT NOT NULL,
    creation_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE admin (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255),
    surname VARCHAR(255),
    email VARCHAR(255) UNIQUE,
    tel INT,
    password VARCHAR(255),
    creation_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    actif BOOLEAN DEFAULT TRUE,
    picture_url VARCHAR(255),
    role ENUM('admin', 'super_admin') DEFAULT 'admin'
);

CREATE TABLE teacher (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    surname VARCHAR(255) NOT NULL,
    gender ENUM('M', 'F') NOT NULL,
    email VARCHAR(255) UNIQUE,
    tel INT,
    password VARCHAR(255),
    registration_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    actif BOOLEAN DEFAULT TRUE,
    picture_url VARCHAR(255)
);

CREATE TABLE class (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(50) NOT NULL UNIQUE,
    level VARCHAR(50) NOT NULL,
    school_year VARCHAR(20) NOT NULL,
    effectif INT DEFAULT 0,
    creation_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    holder_id INT DEFAULT NULL,

    CONSTRAINT FOREIGN KEY (holder_id) REFERENCES teacher(id)
);

CREATE TABLE student (
    id INT PRIMARY KEY AUTO_INCREMENT,
    matricule VARCHAR(100) NOT NULL,
    name VARCHAR(255) NOT NULL,
    surname VARCHAR(255) NOT NULLe,
    gender ENUM('M', 'F') NOT NULL,
    birth_date DATE NOT NULL,
    birth_place VARCHAR(255) NOT NULL,
    email VARCHAR(255) DEFAULT NULL,
    tel INT,
    password VARCHAR(255),
    registration_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    actif BOOLEAN DEFAULT TRUE,
    picture_url VARCHAR(255),
    id_class INT NOT NULL,

    CONSTRAINT FOREIGN KEY (id_class) REFERENCES class(id)
);

CREATE TABLE classroom (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(50) NOT NULL UNIQUE,
    capacity INT DEFAULT 30,
    type VARCHAR(55) DEFAULT 'salle',
    description TEXT DEFAULT NULL
);

CREATE TABLE subject (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255),
    coeff DECIMAL(3, 2) DEFAULT 1.0,
    description TEXT DEFAULT NULL
);

CREATE TABLE dispense (
    id INT PRIMARY KEY AUTO_INCREMENT,
    school_year VARCHAR(20),
    id_teacher INT NOT NULL,
    id_class INT NOT NULL,
    id_subject INT NOT NULL,

    CONSTRAINT FOREIGN KEY (id_teacher) REFERENCES teacher(id),
    CONSTRAINT FOREIGN KEY (id_class) REFERENCES class(id),
    CONSTRAINT FOREIGN KEY (id_subject) REFERENCES subject(id)
);

CREATE TABLE course (
    id INT PRIMARY KEY AUTO_INCREMENT,
    start_hour TIME NOT NULL,
    end_hour TIME NOT NULL,
    id_subject INT NOT NULL,
    id_classroom INT NOT NULL,

    CONSTRAINT FOREIGN KEY (id_subject) REFERENCES subject(id),
    CONSTRAINT FOREIGN KEY (id_classroom) REFERENCES classroom(id)
);

CREATE TABLE assist (
    id INT PRIMARY KEY AUTO_INCREMENT,
    id_course INT NOT NULL,
    id_student INT NOT NULL,

    CONSTRAINT FOREIGN KEY (id_course) REFERENCES course(id),
    CONSTRAINT FOREIGN KEY (id_student) REFERENCES student(id)
);

CREATE TABLE note (
    id INT PRIMARY KEY AUTO_INCREMENT,
    note INT,
    is_validated BOOLEAN DEFAULT FALSE,
    validated_date DATETIME,
    validated_by INT,
    id_student INT NOT NULL,
    id_subject INT NOT NULL,

    CONSTRAINT FOREIGN KEY (id_student) REFERENCES student(id),
    CONSTRAINT FOREIGN KEY (id_subject) REFERENCES subject(id)
);

CREATE TABLE week (
    id INT PRIMARY KEY AUTO_INCREMENT,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL
);

CREATE TABLE timetable (
    id INT PRIMARY KEY AUTO_INCREMENT,
    day ENUM('lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi') NOT NULL,
    start_hour TIME NOT NULL,
    end_hour TIME NOT NULL,
    id_teacher INT NOT NULL,
    id_subject INT NOT NULL,
    id_classroom INT NOT NULL,
    id_week INT NOT NULL,

    CONSTRAINT FOREIGN KEY (id_teacher) REFERENCES teacher(id),
    CONSTRAINT FOREIGN KEY (id_subject) REFERENCES subject(id),
    CONSTRAINT FOREIGN KEY (id_classroom) REFERENCES classroom(id),
    CONSTRAINT FOREIGN KEY (id_week) REFERENCES week(id)
);