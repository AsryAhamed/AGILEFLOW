using Microsoft.AspNetCore.Mvc;

namespace AgileFlow.Controllers
{
    public class TaskController : Controller
    {
        public IActionResult Index() => View();
        public IActionResult Kanban() => View();
        public IActionResult Create() => View();
        public IActionResult Edit(string id) => View();
    }
}
