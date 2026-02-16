using Microsoft.AspNetCore.Mvc;

namespace AgileFlow.Controllers
{
    public class ProjectController : Controller
    {
        public IActionResult Index() => View();
        public IActionResult Create() => View();
        public IActionResult Edit(string id) => View();
        public IActionResult Details(string id) => View();
    }
}
