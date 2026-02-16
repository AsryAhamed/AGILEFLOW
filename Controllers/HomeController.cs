using Microsoft.AspNetCore.Mvc;

namespace AgileFlow.Controllers
{
    public class HomeController : Controller
    {
        public IActionResult Index()
        {
            // Redirect to dashboard if logged in, otherwise to login
            return RedirectToAction("Index", "Dashboard");
        }

        public IActionResult Error()
        {
            return View();
        }
    }
}
