// Spot Marketplace - sample listings used by the prototype.

const HOUR = 60 * 60 * 1000;
const DAY = 24 * HOUR;
const now = Date.now();

const hoursAgo = (hours) => now - hours * HOUR;
const daysAgo = (days) => now - days * DAY;

const products = [
    {
        id: 1,
        name: "Dell Inspiron Laptop",
        category: "Electronics",
        condition: "Used",
        price: 450,
        seller: "Rahul S",
        location: "Boys Hostel",
        postedAt: hoursAgo(2),
        image: "/images/products/laptop.jpg",
        verified: true
    },
    {
        id: 2,
        name: "DBMS Textbook",
        category: "Books",
        condition: "Used",
        price: 12,
        seller: "Anjali M",
        location: "Library Block",
        postedAt: hoursAgo(3),
        image: "/images/products/dbms.jpg",
        verified: true
    },
    {
        id: 3,
        name: "Mountain Cycle",
        category: "Cycles",
        condition: "Used",
        price: 180,
        seller: "Alan Joseph",
        location: "Parking Area",
        postedAt: daysAgo(1),
        image: "/images/products/cycle.jpg",
        verified: true
    },
    {
        id: 4,
        name: "Scientific Calculator",
        category: "Electronics",
        condition: "Used",
        price: 18,
        seller: "Thomas",
        location: "CSE Block",
        postedAt: daysAgo(3),
        image: "/images/products/calculator.jpg",
        verified: true
    },
    {
        id: 5,
        name: "Office Chair",
        category: "Furniture",
        condition: "Used",
        price: 40,
        seller: "Maria",
        location: "Girls Hostel",
        postedAt: hoursAgo(5),
        image: "/images/products/chair.jpg",
        verified: true
    },
    {
        id: 6,
        name: "Study Table",
        category: "Furniture",
        condition: "Used",
        price: 60,
        seller: "John",
        location: "Boys Hostel",
        postedAt: daysAgo(1),
        image: "/images/products/table.jpg",
        verified: true
    },
    {
        id: 7,
        name: "Badminton Racket",
        category: "Sports",
        condition: "New",
        price: 45,
        seller: "Arjun",
        location: "Sports Complex",
        postedAt: hoursAgo(4),
        image: "/images/products/racket.jpg",
        verified: true
    },
    {
        id: 8,
        name: "Hostel Mattress",
        category: "Hostel Essentials",
        condition: "Used",
        price: 30,
        seller: "Ameen Thundikka",
        location: "Hostel Block",
        postedAt: hoursAgo(6),
        image: "/images/products/mattress.jpg",
        verified: true
    },
    {
        id: 9,
        name: "Water Bottle",
        category: "Hostel Essentials",
        condition: "New",
        price: 8,
        seller: "Sneha",
        location: "Food Court",
        postedAt: hoursAgo(5),
        image: "/images/products/bottle.jpg",
        verified: true
    },
    {
        id: 10,
        name: "Mechanical Keyboard",
        category: "Electronics",
        condition: "New",
        price: 80,
        seller: "Akash",
        location: "ECE Block",
        postedAt: hoursAgo(6),
        image: "/images/products/keyboard.jpg",
        verified: true
    },
    {
        id: 11,
        name: "Power Bank",
        category: "Electronics",
        condition: "Used",
        price: 20,
        seller: "Vishnu",
        location: "MBA Block",
        postedAt: daysAgo(1),
        image: "/images/products/powerbank.jpg",
        verified: true
    },
    {
        id: 12,
        name: "Python Programming Book",
        category: "Books",
        condition: "New",
        price: 15,
        seller: "Neha",
        location: "Library",
        postedAt: hoursAgo(7),
        image: "/images/products/python.jpg",
        verified: true
    },
    {
        id: 13,
        name: "Wireless Mouse",
        category: "Electronics",
        condition: "New",
        price: 18,
        seller: "Athul",
        location: "Lab Block",
        postedAt: daysAgo(1),
        image: "/images/products/mouse.jpg",
        verified: true
    },
    {
        id: 14,
        name: "Monitor 24 inch",
        category: "Electronics",
        condition: "Used",
        price: 120,
        seller: "Joseph",
        location: "Hostel",
        postedAt: daysAgo(2),
        image: "/images/products/monitor.jpg",
        verified: true
    },
    {
        id: 15,
        name: "Java Programming Book",
        category: "Books",
        condition: "Used",
        price: 10,
        seller: "Aiswarya",
        location: "Library",
        postedAt: daysAgo(1),
        image: "/images/products/java.jpg",
        verified: true
    },
    {
        id: 16,
        name: "Football",
        category: "Sports",
        condition: "New",
        price: 25,
        seller: "David",
        location: "Football Ground",
        postedAt: hoursAgo(8),
        image: "/images/products/football.jpg",
        verified: true
    },
    {
        id: 17,
        name: "Cricket Bat",
        category: "Sports",
        condition: "Used",
        price: 35,
        seller: "Nikhil",
        location: "Sports Club",
        postedAt: hoursAgo(3),
        image: "/images/products/bat.jpg",
        verified: true
    },
    {
        id: 18,
        name: "Bean Bag",
        category: "Furniture",
        condition: "Used",
        price: 50,
        seller: "Sharon",
        location: "Girls Hostel",
        postedAt: hoursAgo(4),
        image: "/images/products/beanbag.jpg",
        verified: true
    },
    {
        id: 19,
        name: "Desk Lamp",
        category: "Hostel Essentials",
        condition: "New",
        price: 16,
        seller: "Christy",
        location: "Boys Hostel",
        postedAt: daysAgo(1),
        image: "/images/products/lamp.jpg",
        verified: true
    },
    {
        id: 20,
        name: "Electric Kettle",
        category: "Hostel Essentials",
        condition: "Used",
        price: 22,
        seller: "Roshan",
        location: "Hostel",
        postedAt: daysAgo(5),
        image: "/images/products/kettle.jpg",
        verified: true
    },
    {
        id: 21,
        name: "Noise Headphones",
        category: "Electronics",
        condition: "Used",
        price: 38,
        seller: "Anand",
        location: "ECE Block",
        postedAt: hoursAgo(9),
        image: "/images/products/headphones.jpg",
        verified: true
    },
    {
        id: 22,
        name: "Data Structures Book",
        category: "Books",
        condition: "Used",
        price: 11,
        seller: "Abin",
        location: "Library",
        postedAt: hoursAgo(4),
        image: "/images/products/dsa.jpg",
        verified: true
    },
    {
        id: 23,
        name: "Gaming Chair",
        category: "Furniture",
        condition: "Used",
        price: 150,
        seller: "Justin",
        location: "Hostel",
        postedAt: daysAgo(1),
        image: "/images/products/gaming-chair.jpg",
        verified: true
    },
    {
        id: 24,
        name: "Drawing Board",
        category: "Others",
        condition: "Used",
        price: 20,
        seller: "Anna",
        location: "Civil Block",
        postedAt: daysAgo(2),
        image: "/images/products/drawing-board.jpg",
        verified: true
    },
    {
        id: 25,
        name: "USB Flash Drive 64GB",
        category: "Electronics",
        condition: "New",
        price: 14,
        seller: "Mathew",
        location: "Computer Lab",
        postedAt: hoursAgo(1),
        image: "/images/products/usb.jpg",
        verified: true
    }
];

export default products;
