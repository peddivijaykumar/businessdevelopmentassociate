# BDA Team Module - Manufacturing Lead Pipeline Management System

A comprehensive web application for managing lead pipelines, sales tracking, client communication workflows, and team performance metrics for manufacturing businesses.

## Features

### 1. Lead Pipeline Management
- Create and manage sales leads
- Track lead status through pipeline stages (New, Contacted, Qualified, Proposal Sent, Negotiation, Closed Won/Lost)
- Assign leads to team members
- Filter and search leads by various criteria
- Estimate lead value and track priority levels

### 2. Sales Tracking
- Convert leads to sales orders
- Track order status and delivery
- Manage product details and pricing
- Monitor sales performance metrics
- Generate revenue reports

### 3. Client Communication Workflows
- Log all customer interactions (email, phone, meetings, SMS, video calls)
- Track communication outcomes
- Schedule follow-up activities
- Maintain communication history per lead
- Attachment support for communications

### 4. Team Performance Metrics
- Track individual team member performance
- Monitor KPIs (leads generated, contacted, qualified, sales closed)
- Calculate conversion rates and average deal sizes
- Monthly performance summaries
- Team member management and role assignments

## Tech Stack

- **Frontend**: React.js with React Router for navigation
- **Backend**: Node.js with Express.js
- **Database**: MongoDB
- **Authentication**: JWT (JSON Web Tokens)
- **Password Security**: bcryptjs for hashing
- **API Communication**: Axios

## Project Structure

```
intern/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   ├── Lead.js
│   │   ├── Sale.js
│   │   ├── Communication.js
│   │   └── Performance.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── leadController.js
│   │   ├── salesController.js
│   │   ├── communicationController.js
│   │   ├── performanceController.js
│   │   └── teamController.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── leadRoutes.js
│   │   ├── salesRoutes.js
│   │   ├── communicationRoutes.js
│   │   ├── performanceRoutes.js
│   │   └── teamRoutes.js
│   ├── middleware/
│   │   └── auth.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── LeadForm.js
│   │   │   ├── LeadTable.js
│   │   │   ├── SalesForm.js
│   │   │   ├── SalesTable.js
│   │   │   ├── PerformanceChart.js
│   │   │   └── PerformanceTable.js
│   │   ├── pages/
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   ├── Dashboard.js
│   │   │   ├── LeadsPage.js
│   │   │   ├── SalesPage.js
│   │   │   └── PerformancePage.js
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── styles/
│   │   │   ├── App.css
│   │   │   ├── Auth.css
│   │   │   ├── Dashboard.css
│   │   │   ├── Leads.css
│   │   │   ├── Sales.css
│   │   │   ├── Performance.css
│   │   │   ├── Forms.css
│   │   │   ├── Tables.css
│   │   │   └── Charts.css
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   ├── public/
│   │   └── index.html
│   └── package.json
└── README.md
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file from `.env.example`:
```bash
cp .env.example .env
```

4. Update `.env` with your MongoDB URI and JWT secret:
```
MONGO_URI=mongodb://localhost:27017/bda_module
JWT_SECRET=your_secure_secret_key_here
PORT=5000
NODE_ENV=development
```

5. Start the backend server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the frontend development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile (protected)

### Leads
- `POST /api/leads` - Create lead
- `GET /api/leads` - Get all leads
- `GET /api/leads/:id` - Get single lead
- `PUT /api/leads/:id` - Update lead
- `DELETE /api/leads/:id` - Delete lead

### Sales
- `POST /api/sales` - Create sale
- `GET /api/sales` - Get all sales
- `GET /api/sales/:id` - Get single sale
- `PUT /api/sales/:id` - Update sale
- `DELETE /api/sales/:id` - Delete sale

### Communications
- `POST /api/communications` - Log communication
- `GET /api/communications` - Get all communications
- `GET /api/communications/:id` - Get single communication
- `PUT /api/communications/:id` - Update communication
- `DELETE /api/communications/:id` - Delete communication

### Performance
- `GET /api/performance` - Get performance metrics
- `GET /api/performance/:id` - Get single performance record
- `POST /api/performance/:userId/calculate` - Calculate user performance

### Team
- `GET /api/team` - Get all team members
- `GET /api/team/:id` - Get team member
- `PUT /api/team/:id` - Update team member
- `PUT /api/team/:id/deactivate` - Deactivate team member

## Usage

1. **Register/Login**: Create an account or login with existing credentials
2. **Dashboard**: View overall statistics and quick metrics
3. **Leads**: Manage your lead pipeline, create new leads, update status
4. **Sales**: Convert leads to sales, track orders and delivery status
5. **Communications**: Log all customer interactions and follow-ups
6. **Performance**: View team and individual performance metrics

## Database Schema

### Users
- Basic user information (name, email, phone)
- Role-based access (BDA, Manager, Admin)
- Password management with bcrypt

### Leads
- Company and contact details
- Industry classification
- Status tracking through pipeline
- Lead value estimation
- Source tracking
- Priority assignment

### Sales
- Lead references
- Order information
- Product details with pricing
- Delivery tracking
- Order status management

### Communications
- Lead references
- Communication type tracking
- Outcome recording
- Follow-up scheduling
- Attachment support

### Performance
- User references
- Monthly metrics
- KPI calculations
- Target tracking

## Security

- JWT-based authentication
- Password hashing with bcryptjs
- Role-based access control
- Protected API endpoints
- Secure token storage in localStorage

## Future Enhancements

- Email notifications for follow-ups
- Advanced analytics and reporting
- Integration with third-party CRM systems
- Mobile application
- Real-time notifications
- Custom dashboard widgets
- Export to Excel/PDF
- Multi-language support
- Two-factor authentication

## Contributing

Feel free to fork this project and submit pull requests for any improvements.

## License

This project is open source and available under the MIT License.

## Support

For issues or questions, please open an issue in the repository.
