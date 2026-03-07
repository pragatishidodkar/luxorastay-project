CREATE DATABASE hotel_booking;

CREATE TABLE users(
id INT AUTO_INCREMENT PRIMARY KEY,
name VARCHAR(100),
email VARCHAR(100),
password VARCHAR(100)
);

CREATE TABLE hotels(
id INT AUTO_INCREMENT PRIMARY KEY,
hotel_name VARCHAR(200),
city VARCHAR(100),
price INT
);

CREATE TABLE bookings(
id INT AUTO_INCREMENT PRIMARY KEY,
user_id INT,
hotel_id INT,
checkin DATE,
checkout DATE
);