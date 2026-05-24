// Sample data to seed into MongoDB
// Run this in MongoDB Compass or mongoimport

// Users Collection
db.users.insertMany([
  {
    _id: ObjectId(),
    name: "John Doe",
    email: "john@company.com",
    password: "$2a$10$...", // bcrypt hashed password
    phone: "+1-555-0101",
    role: "BDA",
    department: "Sales",
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: ObjectId(),
    name: "Jane Smith",
    email: "jane@company.com",
    password: "$2a$10$...",
    phone: "+1-555-0102",
    role: "Manager",
    department: "Sales",
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: ObjectId(),
    name: "Admin User",
    email: "admin@company.com",
    password: "$2a$10$...",
    phone: "+1-555-0103",
    role: "Admin",
    department: "Management",
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date()
  }
]);

// Leads Collection
db.leads.insertMany([
  {
    _id: ObjectId(),
    companyName: "Tech Manufacturing Inc.",
    contactName: "Robert Johnson",
    email: "robert@techmanuf.com",
    phone: "+1-555-1001",
    industry: "Electronics",
    estimatedValue: 50000,
    status: "Contacted",
    source: "Direct Contact",
    priority: "High",
    assignedTo: ObjectId("user_id_here"),
    description: "Interested in automated assembly systems",
    lastContactedDate: new Date(),
    followUpDate: new Date(Date.now() + 7*24*60*60*1000),
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: ObjectId(),
    companyName: "Precision Metal Works",
    contactName: "Sarah Davis",
    email: "sarah@precisionmetal.com",
    phone: "+1-555-1002",
    industry: "Metal Fabrication",
    estimatedValue: 75000,
    status: "Qualified",
    source: "Referral",
    priority: "Medium",
    assignedTo: ObjectId("user_id_here"),
    description: "Needs CNC machining equipment",
    lastContactedDate: new Date(),
    followUpDate: new Date(Date.now() + 14*24*60*60*1000),
    createdAt: new Date(),
    updatedAt: new Date()
  }
]);

// Sales Collection
db.sales.insertMany([
  {
    _id: ObjectId(),
    leadId: ObjectId("lead_id_here"),
    orderNumber: "ORD-2024-001",
    amount: 50000,
    products: [
      {
        name: "Automated Assembly Line",
        quantity: 1,
        unitPrice: 50000,
        total: 50000
      }
    ],
    status: "Confirmed",
    closedDate: new Date(),
    expectedDelivery: new Date(Date.now() + 30*24*60*60*1000),
    actualDelivery: null,
    notes: "Rush delivery requested",
    createdBy: ObjectId("user_id_here"),
    createdAt: new Date(),
    updatedAt: new Date()
  }
]);

// Communications Collection
db.communications.insertMany([
  {
    _id: ObjectId(),
    leadId: ObjectId("lead_id_here"),
    communicationType: "Phone Call",
    subject: "Product Discussion",
    message: "Discussed technical specifications and pricing",
    communicatedBy: ObjectId("user_id_here"),
    duration: 45,
    outcome: "Interested",
    nextFollowUp: new Date(Date.now() + 7*24*60*60*1000),
    attachments: [],
    createdAt: new Date(),
    updatedAt: new Date()
  }
]);

// Performance Collection
db.performances.insertMany([
  {
    _id: ObjectId(),
    userId: ObjectId("user_id_here"),
    month: new Date(2024, 4, 1),
    leadsGenerated: 15,
    leadsContacted: 12,
    leadsQualified: 8,
    salesClosed: 3,
    totalSalesValue: 150000,
    conversionRate: 20,
    averageDealSize: 50000,
    communicationsLogged: 25,
    targetMet: true,
    notes: "Excellent performance this month",
    createdAt: new Date(),
    updatedAt: new Date()
  }
]);
