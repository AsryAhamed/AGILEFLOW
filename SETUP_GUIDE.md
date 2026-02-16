# AgileFlow - Quick Setup Guide

## 🚀 Get Started in 3 Minutes

### Step 1: Prerequisites Check
Ensure you have .NET 8 SDK installed:
```bash
dotnet --version
```
Should show 8.0.x or higher. If not, download from: https://dotnet.microsoft.com/download/dotnet/8.0

### Step 2: Extract and Navigate
```bash
# Extract the ZIP file
# Navigate to the project folder
cd AgileFlow
```

### Step 3: Run the Application
```bash
# Restore dependencies (first time only)
dotnet restore

# Run the application
dotnet run
```

### Step 4: Open in Browser
The application will display URLs like:
```
Now listening on: https://localhost:5001
Now listening on: http://localhost:5000
```

Open either URL in your browser.

### Step 5: Login
Use any of these demo accounts:

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@agileflow.com | admin123 |
| Project Manager | manager@agileflow.com | manager123 |
| Team Member | team@agileflow.com | team123 |

---

## 📋 What to Try First

1. **Login** as Admin to see the full system
2. **View Dashboard** - See projects and analytics
3. **Check Kanban Board** - Drag tasks between columns
4. **Create a Project** - Try the project creation flow
5. **Manage Tasks** - Create, assign, and track tasks

---

## 🔧 Troubleshooting

### Port Already in Use
```bash
# Use a different port
dotnet run --urls="https://localhost:5555"
```

### LocalStorage Not Working
- Ensure your browser allows LocalStorage
- Check if you're not in Incognito/Private mode
- Clear browser cache if needed

### Application Won't Start
```bash
# Clean and rebuild
dotnet clean
dotnet build
dotnet run
```

### Seed Data Not Loading
- Open browser console (F12)
- Run: `localStorage.clear(); location.reload();`
- This will reset everything with fresh seed data

---

## 📁 File Structure Quick Reference

```
AgileFlow/
├── wwwroot/js/           ← All JavaScript services
├── Views/                ← All Razor pages
├── Controllers/          ← MVC controllers
├── Program.cs           ← Entry point
└── README.md            ← Full documentation
```

---

## 🎯 Key Features to Explore

### 1. Kanban Board (`/Task/Kanban`)
- Drag and drop tasks between columns
- Filter by project/sprint
- Search tasks

### 2. Dashboard (`/Dashboard/Index`)
- Different views for each role
- Real-time charts
- Project statistics

### 3. Project Management (`/Project/Index`)
- Create new projects
- Track progress
- View project details

### 4. Sprint Planning (`/Sprint/Index`)
- Create sprints
- Assign to projects
- Monitor progress

---

## 💡 Pro Tips

1. **Data Persistence**: All data is saved automatically in browser LocalStorage
2. **Reset Data**: Clear localStorage to start fresh
3. **Role Testing**: Create accounts with different roles to test access levels
4. **Browser DevTools**: Use F12 to inspect data in LocalStorage
5. **Multiple Browsers**: Test on different browsers - data is browser-specific

---

## 🎓 Learning Points

This project demonstrates:
- MVC architecture in ASP.NET Core
- Client-side data management
- Role-based access control
- Drag-and-drop interfaces
- Chart.js integration
- Modern CSS with CSS Variables
- Service-oriented JavaScript

---

## 📝 Common Commands

```bash
# Run the application
dotnet run

# Run on specific port
dotnet run --urls="http://localhost:3000"

# Build for production
dotnet publish -c Release

# Clean project
dotnet clean

# Restore packages
dotnet restore
```

---

## 🐛 Debug Mode

To see more detailed logs:
```bash
# Run in development mode (default)
dotnet run --environment Development
```

Open browser console (F12) to see:
- Authentication flow logs
- Data operations
- Service calls
- Error messages

---

## ✅ Success Checklist

- [ ] .NET 8 SDK installed
- [ ] Project extracted/cloned
- [ ] `dotnet restore` completed
- [ ] Application running (`dotnet run`)
- [ ] Browser opened to localhost URL
- [ ] Logged in with demo account
- [ ] Dashboard loads correctly
- [ ] Kanban board shows tasks
- [ ] Can create new project/task

---

## 🆘 Need Help?

1. Check README.md for full documentation
2. Review code comments in JavaScript files
3. Open browser console for error messages
4. Ensure LocalStorage is not full/blocked
5. Try in a different browser

---

## 🎉 You're Ready!

Start exploring AgileFlow and managing your projects efficiently!

**Next Steps:**
1. Create your first project
2. Add team members
3. Create sprints
4. Start tracking tasks on the Kanban board

Enjoy! 🚀
