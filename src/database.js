import { faker } from '@faker-js/faker';

// Mock database using localStorage
const DB_PREFIX = 'futuredev_';

export async function initializeDatabase() {
  // Initialize users if not exists
  if (!localStorage.getItem(`${DB_PREFIX}users`)) {
    const users = generateMockUsers();
    saveToStorage('users', users);
  }
  
  // Initialize products if not exists
  if (!localStorage.getItem(`${DB_PREFIX}products`)) {
    const products = generateMockProducts(50);
    saveToStorage('products', products);
  }
  
  // Initialize transactions if not exists
  if (!localStorage.getItem(`${DB_PREFIX}transactions`)) {
    const transactions = generateMockTransactions(100);
    saveToStorage('transactions', transactions);
  }
  
  // Initialize courses if not exists
  if (!localStorage.getItem(`${DB_PREFIX}courses`)) {
    const courses = generateMockCourses();
    saveToStorage('courses', courses);
  }
  
  // Initialize students if not exists
  if (!localStorage.getItem(`${DB_PREFIX}students`)) {
    const students = generateMockStudents(25);
    saveToStorage('students', students);
  }
}

function saveToStorage(key, data) {
  localStorage.setItem(`${DB_PREFIX}${key}`, JSON.stringify(data));
}

function getFromStorage(key) {
  const data = localStorage.getItem(`${DB_PREFIX}${key}`);
  return data ? JSON.parse(data) : [];
}

// User operations
export function getUsers() {
  return getFromStorage('users');
}

// Product CRUD operations
export function getProducts() {
  return getFromStorage('products');
}

export function addProduct(product) {
  const products = getProducts();
  const newProduct = {
    id: Date.now(),
    ...product,
    createdAt: new Date().toISOString()
  };
  products.push(newProduct);
  saveToStorage('products', products);
  return newProduct;
}

export function updateProduct(id, updates) {
  const products = getProducts();
  const index = products.findIndex(p => p.id === id);
  if (index !== -1) {
    products[index] = { ...products[index], ...updates };
    saveToStorage('products', products);
    return products[index];
  }
  return null;
}

export function deleteProduct(id) {
  const products = getProducts();
  const filtered = products.filter(p => p.id !== id);
  saveToStorage('products', filtered);
  return true;
}

// Transaction operations
export function getTransactions() {
  return getFromStorage('transactions');
}

export function addTransaction(transaction) {
  const transactions = getTransactions();
  const newTransaction = {
    id: Date.now(),
    ...transaction,
    createdAt: new Date().toISOString()
  };
  transactions.push(newTransaction);
  saveToStorage('transactions', transactions);
  return newTransaction;
}

// Course operations
export function getCourses() {
  return getFromStorage('courses');
}

export function addCourse(course) {
  const courses = getCourses();
  const newCourse = {
    id: Date.now(),
    ...course,
    createdAt: new Date().toISOString()
  };
  courses.push(newCourse);
  saveToStorage('courses', courses);
  return newCourse;
}

// Student operations
export function getStudents() {
  return getFromStorage('students');
}

export function addStudent(student) {
  const students = getStudents();
  const newStudent = {
    id: Date.now(),
    ...student,
    createdAt: new Date().toISOString()
  };
  students.push(newStudent);
  saveToStorage('students', students);
  return newStudent;
}

// Mock data generators
function generateMockUsers() {
  const users = [
    {
      id: 1,
      email: 'admin@admin.com',
      password: 'admin',
      name: 'Admin User',
      role: 'admin',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=admin'
    },
    {
      id: 2,
      email: 'user@user.com',
      password: 'user',
      name: 'Regular User',
      role: 'user',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user'
    }
  ];

  for (let i = 3; i <= 10; i++) {
    const firstName = faker.person.firstName();
    const lastName = faker.person.lastName();
    users.push({
      id: i,
      email: faker.internet.email({ firstName, lastName }).toLowerCase(),
      password: 'password', // Simple password for demo purposes
      name: `${firstName} ${lastName}`,
      role: 'user',
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${firstName}`
    });
  }
  return users;
}


function generateMockProducts(count) {
  const categories = ['Electronics', 'Books', 'Courses', 'Software', 'Hardware'];
  
  return Array.from({ length: count }, () => ({
    id: faker.number.int({ min: 1000, max: 9999 }),
    name: faker.commerce.productName(),
    category: faker.helpers.arrayElement(categories),
    price: parseFloat(faker.commerce.price({ min: 10, max: 1000 })),
    stock: faker.number.int({ min: 0, max: 100 }),
    description: faker.commerce.productDescription(),
    image: `https://picsum.photos/seed/${faker.string.uuid()}/300/300`,
    createdAt: faker.date.past().toISOString()
  }));
}

function generateMockTransactions(count) {
  const products = generateMockProducts(20);
  
  return Array.from({ length: count }, () => {
    const product = faker.helpers.arrayElement(products);
    const quantity = faker.number.int({ min: 1, max: 5 });
    
    return {
      id: faker.string.uuid(),
      productId: product.id,
      productName: product.name,
      quantity,
      price: product.price,
      total: (product.price * quantity).toFixed(2),
      customerName: faker.person.fullName(),
      customerEmail: faker.internet.email(),
      status: faker.helpers.arrayElement(['completed', 'pending', 'cancelled']),
      createdAt: faker.date.past().toISOString()
    };
  });
}

function generateMockCourses() {
  const technologies = ['React', 'Vue', 'Angular', 'Node.js', 'Python', 'TypeScript', 'JavaScript', 'CSS', 'HTML'];
  const levels = ['Beginner', 'Intermediate', 'Advanced'];
  
  return Array.from({ length: 12 }, () => ({
    id: faker.number.int({ min: 1, max: 999 }),
    title: `${faker.helpers.arrayElement(technologies)} for ${faker.helpers.arrayElement(levels)}`,
    description: faker.lorem.paragraphs(2),
    instructor: faker.person.fullName(),
    duration: `${faker.number.int({ min: 4, max: 24 })} weeks`,
    level: faker.helpers.arrayElement(levels),
    technology: faker.helpers.arrayElement(technologies),
    price: parseFloat(faker.commerce.price({ min: 50, max: 500 })),
    enrolled: faker.number.int({ min: 10, max: 150 }),
    rating: parseFloat(faker.number.float({ min: 3.5, max: 5, fractionDigits: 1 })),
    image: `https://picsum.photos/seed/${faker.string.uuid()}/400/250`,
    createdAt: faker.date.past().toISOString()
  }));
}

function generateMockStudents(count) {
  return Array.from({ length: count }, () => ({
    id: faker.number.int({ min: 1000, max: 9999 }),
    name: faker.person.fullName(),
    email: faker.internet.email(),
    phone: faker.phone.number(),
    course: faker.helpers.arrayElement(['React Basics', 'Vue Advanced', 'JavaScript Fundamentals', 'TypeScript Mastery']),
    enrolledDate: faker.date.past().toISOString(),
    status: faker.helpers.arrayElement(['active', 'completed', 'dropped']),
    progress: faker.number.int({ min: 0, max: 100 }),
    avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${faker.string.uuid()}`
  }));
}
