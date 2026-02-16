using Microsoft.AspNetCore.Mvc;

namespace AgileFlow.Controllers
{
    public class SprintController : Controller
    {
        public IActionResult Index() => View();
        public IActionResult Create() => View();
        public IActionResult Edit(string id) => View();
    }
}
