# AgileFlow - Complete Technical Overview

## 🎯 Project Summary

**AgileFlow Lite** is a full-featured Agile Project Management System built entirely without a database. All data persists in browser LocalStorage, making it perfect for demos, prototypes, learning, and small team use.

---

## 📋 Technical Architecture

### Backend: ASP.NET Core 8 MVC
- **Pattern**: Model-View-Controller
- **Framework**: .NET 8
- **No Database**: All data handled client-side
- **Controllers**: Simple routing and view rendering only

### Frontend Stack
- **UI Framework**: Bootstrap 5.3
- **JavaScript**: Vanilla ES6+ (No frameworks)
- **Charts**: Chart.js 4.4
- **Icons**: Font Awesome 6.4
- **Fonts**: Google Fonts (Inter)

### Data Management
- **Storage**: Browser LocalStorage API
- **Format**: JSON serialization
- **Services**: Modular JavaScript service architecture
- **Persistence**: Automatic on all operations

---

## 🏗️ System Architecture

```
┌─────────────────────────────────────────┐
│         ASP.NET Core MVC (Server)       │
│                                         │
│  ┌──────────────────────────────────┐  │
│  │     Controllers (Routing Only)   │  │
│  └──────────────────────────────────┘  │
│               │                         │
│               ▼                         │
│  ┌──────────────────────────────────┐  │
│  │      Razor Views (HTML)          │  │
│  └──────────────────────────────────┘  │
└─────────────────────────────────────────┘
                │
                ▼
┌─────────────────────────────────────────┐
│          Browser (Client)               │
│                                         │
│  ┌──────────────────────────────────┐  │
│  │   JavaScript Services Layer      │  │
│  │   ┌────────────────────────┐    │  │
│  │   │  storageService.js     │    │  │
│  │   │  authService.js        │    │  │
│  │   │  projectService.js     │    │  │
│  │   │  sprintService.js      │    │  │
│  │   │  taskService.js        │    │  │
│  │   │  dashboard.js          │    │  │
│  │   │  kanban.js             │    │  │
│  │   └────────────────────────┘    │  │
│  └──────────────────────────────────┘  │
│               │                         │
│               ▼                         │
│  ┌──────────────────────────────────┐  │
│  │      LocalStorage (JSON)         │  │
│  │   • users                        │  │
│  │   • projects                     │  │
│  │   • sprints                      │  │
│  │   • tasks                        │  │
│  │   • current_user                 │  │
│  └──────────────────────────────────┘  │
└─────────────────────────────────────────┘
```

---

## 📦 File Structure & Responsibilities

### Controllers (Server-Side Routing)
```
Controllers/
├── HomeController.cs          → Landing page & error handling
├── AuthController.cs          → Login/Register views
├── DashboardController.cs     → Dashboard view
├── ProjectController.cs       → Project CRUD views
├── SprintController.cs        → Sprint management views
├── TaskController.cs          → Task & Kanban views
└── ReportController.cs        → Analytics views
```

**Purpose**: Pure routing - no business logic. All logic in JavaScript.

### Views (Razor/HTML Templates)
```
Views/
├── Shared/
│   └── _Layout.cshtml         → Master layout with sidebar
├── Auth/
│   ├── Login.cshtml           → Authentication page
│   └── Register.cshtml        → User registration
├── Dashboard/
│   └── Index.cshtml           → Role-based dashboard
├── Project/
│   ├── Index.cshtml           → Project list
│   └── Create.cshtml          → Project creation form
├── Sprint/
│   └── Index.cshtml           → Sprint management
└── Task/
    ├── Index.cshtml           → Task list
    ├── Kanban.cshtml          → Drag-drop board
    └── Create.cshtml          → Task creation form
```

### JavaScript Services (Client-Side Logic)
```
wwwroot/js/
├── storageService.js          → LocalStorage wrapper (Core)
├── authService.js             → Authentication & sessions
├── projectService.js          → Project CRUD operations
├── sprintService.js           → Sprint management
├── taskService.js             → Task operations
├── dashboard.js               → Chart rendering & stats
└── kanban.js                  → Drag-drop functionality
```

### Styles
```
wwwroot/css/
└── main.css                   → Complete custom styling
    ├── CSS Variables          → Design system
    ├── Layout (Sidebar)       → App structure
    ├── Components             → Cards, buttons, forms
    ├── Kanban Board           → Drag-drop styling
    ├── Dashboard              → Stats & charts
    └── Responsive Design      → Mobile-first
```

---

## 🔐 Authentication System

### How It Works
1. **Registration**: User data stored in `agileflow_users` array
2. **Login**: Credentials validated against stored users
3. **Session**: Current user stored in `agileflow_current_user`
4. **Roles**: Three levels - Admin, Project Manager, Team Member
5. **Protection**: JavaScript checks on each page load

### Role-Based Access
```javascript
// Example protection
AuthService.protectPage('Admin'); // Admin only
AuthService.protectPage();        // Any authenticated user
```

### Roles & Permissions
| Role | Permissions |
|------|-------------|
| **Admin** | Full system access, user management, all projects |
| **Project Manager** | Manage own projects, create sprints, assign tasks |
| **Team Member** | View assigned tasks, update task status |

---

## 💾 Data Models

### User
```javascript
{
  id: "usr_123...",
  email: "user@example.com",
  password: "hashed_password",
  firstName: "John",
  lastName: "Doe",
  role: "Team Member",
  avatar: "https://...",
  createdAt: "2025-02-15T..."
}
```

### Project
```javascript
{
  id: "prj_123...",
  name: "E-Commerce Platform",
  description: "Full platform redesign",
  status: "In Progress",
  startDate: "2025-01-15",
  endDate: "2025-06-30",
  budget: 150000,
  managerId: "usr_123...",
  teamMembers: ["usr_456...", "usr_789..."],
  createdAt: "2025-02-15T...",
  updatedAt: "2025-02-15T..."
}
```

### Sprint
```javascript
{
  id: "spr_123...",
  name: "Sprint 1 - Foundation",
  projectId: "prj_123...",
  startDate: "2025-01-15",
  endDate: "2025-01-29",
  goal: "Set up infrastructure",
  status: "Active",
  createdAt: "2025-02-15T...",
  updatedAt: "2025-02-15T..."
}
```

### Task
```javascript
{
  id: "tsk_123...",
  title: "Implement authentication",
  description: "Set up JWT auth",
  projectId: "prj_123...",
  sprintId: "spr_123...",
  assigneeId: "usr_123...",
  status: "In Progress",
  priority: "High",
  storyPoints: 8,
  tags: ["Backend", "Security"],
  dueDate: "2025-02-20",
  createdAt: "2025-02-15T...",
  updatedAt: "2025-02-15T..."
}
```

---

## 🎨 Design System

### Color Palette
```css
/* Primary Colors */
--primary-900: #1e1b4b;  /* Deep indigo */
--primary-600: #4f46e5;  /* Main brand */
--primary-400: #818cf8;  /* Light accent */

/* Semantic Colors */
--success: #10b981;      /* Green */
--warning: #f59e0b;      /* Amber */
--danger: #ef4444;       /* Red */
--info: #3b82f6;         /* Blue */
```

### Typography
- **Font Family**: Inter (Modern, clean)
- **Headings**: 700 weight
- **Body**: 400 weight
- **UI Elements**: 600 weight

### Spacing System
```css
--space-xs: 0.25rem;   /* 4px */
--space-sm: 0.5rem;    /* 8px */
--space-md: 1rem;      /* 16px */
--space-lg: 1.5rem;    /* 24px */
--space-xl: 2rem;      /* 32px */
```

---

## 📊 Dashboard Analytics

### Chart Types Used
1. **Doughnut Charts**: Project/Task status distribution
2. **Bar Charts**: Task distribution by status
3. **Line Charts**: Sprint progress over time
4. **Horizontal Bar**: Project timelines

### Metrics Tracked
- Total projects, users, tasks, sprints
- Completion rates and percentages
- Overdue task counts
- Sprint velocity
- Priority distribution

---

## 🎯 Key Features Implementation

### 1. Kanban Board (Drag & Drop)
**Technology**: Native HTML5 Drag and Drop API
**Files**: `kanban.js`, `Task/Kanban.cshtml`

**How it works**:
```javascript
// 1. Cards are draggable
<div class="task-card" draggable="true" data-task-id="...">

// 2. Columns accept drops
column.addEventListener('drop', (e) => {
  const newStatus = column.dataset.status;
  TaskService.updateTaskStatus(taskId, newStatus);
});

// 3. Visual feedback
card.addEventListener('dragstart', () => {
  card.classList.add('dragging');
});
```

### 2. Real-Time Progress Calculation
```javascript
// Automatic progress based on completed tasks
calculateProgress(projectId) {
  const tasks = TaskService.getTasksByProject(projectId);
  const completed = tasks.filter(t => t.status === 'Done').length;
  return Math.round((completed / tasks.length) * 100);
}
```

### 3. Role-Based Dashboard Views
```javascript
// Dashboard shows different content based on user role
if (user.role === 'Admin') {
  showAdminDashboard();
} else if (user.role === 'Project Manager') {
  showManagerDashboard();
} else {
  showTeamMemberDashboard();
}
```

---

## 🔄 Data Flow Example

### Creating a Task
```
1. User fills form → /Task/Create
2. JavaScript captures form submit
3. TaskService.createTask(data)
4. Generate unique ID
5. Validate data
6. Add to tasks array
7. Save to LocalStorage
8. Redirect to Kanban board
9. Kanban loads tasks from LocalStorage
10. Renders task cards
```

### Moving Task on Kanban
```
1. User drags task card
2. Drops in new column
3. draggedTask ID captured
4. New status detected from column
5. TaskService.updateTaskStatus()
6. LocalStorage updated
7. Board re-rendered
8. Notification shown
```

---

## 🚀 Performance Optimizations

1. **Lazy Loading**: Charts only render when dashboard loaded
2. **Event Delegation**: Single listener per column (not per card)
3. **Debounced Search**: Search input waits for user to stop typing
4. **Cached Selectors**: DOM queries minimized
5. **CSS Transitions**: Hardware-accelerated animations

---

## 🔒 Security Considerations

### Current Implementation
- ⚠️ **Demo purposes only**
- Passwords stored in plain text
- No CSRF protection
- No rate limiting
- Client-side validation only

### Production Recommendations
```csharp
// 1. Hash passwords
using BCrypt.Net;
var hashedPassword = BCrypt.HashPassword(password);

// 2. Implement JWT
services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)

// 3. Add validation attributes
[ValidateAntiForgeryToken]
public IActionResult Create([Bind("Name,Email")] User user)

// 4. Move to real database
services.AddDbContext<ApplicationDbContext>()
```

---

## 📈 Scalability Path

### Current: LocalStorage (~5-10MB limit)
✅ Perfect for: Demos, prototypes, small teams
❌ Limitations: Browser-specific, size limits, no real-time sync

### Migration Path to Production:

#### Phase 1: Keep Architecture, Add Backend
```csharp
// Keep same JavaScript services
// Replace LocalStorage with API calls
fetch('/api/tasks', {
  method: 'POST',
  body: JSON.stringify(taskData)
})
```

#### Phase 2: Add Database
```csharp
// SQL Server / PostgreSQL
public class ApplicationDbContext : DbContext
{
    public DbSet<User> Users { get; set; }
    public DbSet<Project> Projects { get; set; }
    public DbSet<Sprint> Sprints { get; set; }
    public DbSet<Task> Tasks { get; set; }
}
```

#### Phase 3: Add Real-Time Features
```csharp
// SignalR for live updates
services.AddSignalR();

// Notify all clients when task moves
await Clients.All.SendAsync("TaskMoved", taskId, newStatus);
```

---

## 🧪 Testing Approach

### Manual Testing Checklist
- [ ] All roles can login
- [ ] Dashboard loads with correct data for each role
- [ ] Projects can be created/edited
- [ ] Sprints can be managed
- [ ] Tasks can be created and assigned
- [ ] Kanban drag-drop works
- [ ] Charts render correctly
- [ ] LocalStorage persists after refresh
- [ ] Responsive design works on mobile

### Automated Testing (Recommended)
```javascript
// Unit tests for services
describe('TaskService', () => {
  it('should create task with valid data', () => {
    const result = TaskService.createTask(validData);
    expect(result.success).toBe(true);
  });
});

// E2E tests with Playwright/Cypress
test('user can create and move task', async () => {
  await page.goto('/Task/Create');
  await page.fill('#taskTitle', 'Test Task');
  await page.click('button[type="submit"]');
  // ... test drag-drop
});
```

---

## 📚 Learning Resources

### Technologies Used
- [ASP.NET Core MVC](https://docs.microsoft.com/aspnet/core/mvc/)
- [Chart.js Documentation](https://www.chartjs.org/docs/)
- [Bootstrap 5](https://getbootstrap.com/docs/5.3/)
- [MDN Web Docs - LocalStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)
- [HTML5 Drag and Drop API](https://developer.mozilla.org/en-US/docs/Web/API/HTML_Drag_and_Drop_API)

### Code Patterns Demonstrated
- Service-oriented JavaScript architecture
- MVC pattern in ASP.NET Core
- LocalStorage as a database alternative
- Role-based access control
- Drag-and-drop interfaces
- Chart.js integration
- Responsive design principles

---

## 🎓 Use Cases

### Perfect For:
✅ Learning ASP.NET Core MVC
✅ Portfolio projects
✅ Prototyping Agile tools
✅ Understanding LocalStorage
✅ Practicing JavaScript patterns
✅ Client-side state management
✅ UI/UX experimentation

### Not Suitable For:
❌ Production enterprise use
❌ Multi-user collaboration (no real-time sync)
❌ Large datasets (LocalStorage limits)
❌ Security-critical applications
❌ Cross-device synchronization

---

## 🔗 Quick Links

- [Main README](README.md) - User documentation
- [Setup Guide](SETUP_GUIDE.md) - Installation steps
- [GitHub Repository](#) - Source code
- [Live Demo](#) - Try it online

---

## 📞 Support & Contributing

### Found a bug?
1. Check browser console for errors
2. Verify LocalStorage is enabled
3. Try clearing browser cache
4. Test in different browser

### Want to contribute?
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

---

## 📄 License

MIT License - Free to use, modify, and distribute.

---

**Built with ❤️ using ASP.NET Core 8, Bootstrap 5, and Vanilla JavaScript**

---

*Last Updated: February 2025*
