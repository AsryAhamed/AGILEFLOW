using Microsoft.AspNetCore.Mvc;

namespace AgileFlow.Controllers
{
    public class DashboardController : Controller
    {
        public IActionResult Index()
        {
            return View();
        }
    }
}
