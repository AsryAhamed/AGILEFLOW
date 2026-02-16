# AgileFlow - Lite Version

**A Modern Agile Project Management System**

Built with ASP.NET Core 8 MVC, Bootstrap 5, and Vanilla JavaScript. All data persists in browser LocalStorage - no database required!

![AgileFlow Banner](https://via.placeholder.com/1200x300/4f46e5/ffffff?text=AgileFlow+-+Agile+Project+Management)

---

## 🚀 Features

### ✅ Authentication System (LocalStorage Based)
- User registration and login
- Role-based access control (Admin, Project Manager, Team Member)
- Secure session management
- Profile management

### ✅ Project Management
- Create, edit, and delete projects
- Track project status (Planning, In Progress, Completed)
- Set budgets and timelines
- Automatic progress calculation based on tasks
- Project dashboard with analytics

### ✅ Sprint Module
- Create and manage sprints
- Assign sprints to projects
- Track sprint progress
- Sprint burndown charts
- Active sprint monitoring

### ✅ Task Management
- Create, edit, and delete tasks
- Assign tasks to team members
- Priority levels (High, Medium, Low)
- Task statuses (To Do, In Progress, Done)
- Story points and tags
- Due date tracking

### ✅ Kanban Board
- **Drag-and-drop interface**
- Three-column layout (To Do, In Progress, Done)
- Filter by project and sprint
- Search functionality
- Real-time task updates

### ✅ Role-Based Dashboards
- **Admin Dashboard**: System-wide analytics, user management, project overview
- **Project Manager Dashboard**: My projects, sprint progress, team performance
- **Team Member Dashboard**: My tasks, overdue items, completion stats

### ✅ Analytics & Reports
- Chart.js visualizations
- Project status distribution
- Task analytics
- Sprint burndown charts
- Priority distribution

---

## 🛠️ Tech Stack

- **Backend**: ASP.NET Core 8 MVC
- **Frontend**: Bootstrap 5, Vanilla JavaScript
- **Charts**: Chart.js
- **Icons**: Font Awesome 6
- **Storage**: Browser LocalStorage (JSON)
- **No Database Required**: ✅

---

## 📦 Installation & Setup

### Prerequisites
- .NET 8 SDK ([Download here](https://dotnet.microsoft.com/download/dotnet/8.0))
- A modern web browser (Chrome, Firefox, Edge, Safari)

### Step 1: Clone or Download
```bash
# If using Git
git clone <repository-url>
cd AgileFlow

# Or extract the ZIP file to a directory
```

### Step 2: Restore Dependencies
```bash
dotnet restore
```

### Step 3: Run the Application
```bash
dotnet run
```

The application will start at: `https://localhost:5001` or `http://localhost:5000`

### Step 4: Login with Demo Account
Open your browser and navigate to the application URL. Use one of these demo accounts:

**Admin Account:**
- Email: `admin@agileflow.com`
- Password: `admin123`

**Project Manager Account:**
- Email: `manager@agileflow.com`
- Password: `manager123`

**Team Member Account:**
- Email: `team@agileflow.com`
- Password: `team123`

---

## 📁 Project Structure

```
AgileFlow/
├── Controllers/          # MVC Controllers
│   ├── HomeController.cs
│   ├── AuthController.cs
│   ├── DashboardController.cs
│   ├── ProjectController.cs
│   ├── SprintController.cs
│   ├── TaskController.cs
│   └── ReportController.cs
│
├── Views/               # Razor Views
│   ├── Auth/
│   │   ├── Login.cshtml
│   │   └── Register.cshtml
│   ├── Dashboard/
│   │   └── Index.cshtml
│   ├── Project/
│   │   ├── Index.cshtml
│   │   ├── Create.cshtml
│   │   └── Edit.cshtml
│   ├── Sprint/
│   │   └── Index.cshtml
│   ├── Task/
│   │   ├── Index.cshtml
│   │   ├── Kanban.cshtml
│   │   ├── Create.cshtml
│   │   └── Edit.cshtml
│   └── Shared/
│       └── _Layout.cshtml
│
├── wwwroot/
│   ├── css/
│   │   └── main.css            # Custom styling
│   └── js/
│       ├── storageService.js    # LocalStorage utilities
│       ├── authService.js       # Authentication
│       ├── projectService.js    # Project management
│       ├── sprintService.js     # Sprint management
│       ├── taskService.js       # Task management
│       ├── dashboard.js         # Dashboard logic
│       └── kanban.js            # Kanban board
│
├── Program.cs           # Application entry point
└── AgileFlow.csproj    # Project configuration
```

---

## 💾 Data Storage

All data is stored in browser LocalStorage as JSON:

### Storage Keys:
- `agileflow_users` - User accounts
- `agileflow_current_user` - Current session
- `agileflow_projects` - All projects
- `agileflow_sprints` - All sprints
- `agileflow_tasks` - All tasks
- `agileflow_settings` - Application settings

### Seed Data:
The application comes pre-loaded with:
- 3 demo users (Admin, Manager, Team Member)
- 3 sample projects
- 3 sprints
- 6 tasks

### Clear Data:
To reset all data, open browser console and run:
```javascript
localStorage.clear();
location.reload();
```

---

## 🎨 Design Philosophy

AgileFlow features a **modern, distinctive design** with:

- **Bold Color Palette**: Deep indigo primary colors with vibrant accents
- **Clean Typography**: Inter font family throughout
- **Smooth Animations**: CSS transitions and fade-ins
- **Gradient Accents**: Subtle gradients on buttons and cards
- **Card-Based Layout**: Elevated, shadow-based components
- **Responsive Design**: Mobile-first approach

---

## 🔒 Security Notes

⚠️ **Important**: This is a demo application for development/portfolio purposes.

**For Production Use:**
- Implement proper password hashing (bcrypt, Argon2)
- Add JWT or proper session management
- Implement HTTPS
- Add CSRF protection
- Validate all inputs server-side
- Consider moving to a real database
- Add rate limiting
- Implement proper logging

---

## 🎯 Key Features Explained

### Kanban Board
The drag-and-drop Kanban board allows you to:
- Move tasks between columns by dragging
- Filter by project and sprint
- Search tasks in real-time
- Quick edit/delete from card view

### Dashboard Analytics
Each role sees different data:
- **Admin**: System health, all projects, user count
- **Manager**: My projects, sprint velocity, team progress
- **Team**: My task list, priorities, upcoming deadlines

### Sprint Management
- Create time-boxed sprints
- Assign tasks to sprints
- Track sprint progress
- View burndown charts
- Manage sprint backlogs

---

## 🚀 Deployment

### Deploy to Azure
```bash
dotnet publish -c Release
# Upload to Azure App Service
```

### Deploy to IIS
1. Publish: `dotnet publish -c Release -o ./publish`
2. Copy `publish` folder to IIS
3. Create new site in IIS Manager
4. Set application pool to "No Managed Code"

### Deploy as GitHub Pages (Static Export)
This version requires a server. For static deployment, consider converting to pure HTML/JS.

---

## 🤝 Contributing

This is a demo project, but feel free to:
- Report bugs
- Suggest features
- Submit pull requests
- Use as a learning resource

---

## 📄 License

MIT License - Feel free to use this project for learning, portfolios, or as a starting point for your own applications.

---

## 🎓 Learning Resources

This project demonstrates:
- ✅ ASP.NET Core MVC architecture
- ✅ LocalStorage data persistence
- ✅ Service-oriented JavaScript
- ✅ Drag-and-drop with native JavaScript
- ✅ Chart.js integration
- ✅ Bootstrap 5 components
- ✅ Role-based access control
- ✅ SPA-like interactions without frameworks

---

## 📞 Support

For questions or issues:
1. Check the code comments
2. Review the JavaScript console for errors
3. Ensure LocalStorage is enabled in your browser
4. Try clearing browser cache

---

## 🎉 Credits

Built with ❤️ using:
- ASP.NET Core 8
- Bootstrap 5
- Chart.js
- Font Awesome
- Inter Font Family

---

**Happy Project Managing! 🚀**

---

## Screenshots

### Login Page
![Login](https://via.placeholder.com/800x500/4f46e5/ffffff?text=Login+Page)

### Dashboard
![Dashboard](https://via.placeholder.com/800x500/4f46e5/ffffff?text=Dashboard)

### Kanban Board
![Kanban](https://via.placeholder.com/800x500/4f46e5/ffffff?text=Kanban+Board)

### Projects
![Projects](https://via.placeholder.com/800x500/4f46e5/ffffff?text=Projects)
