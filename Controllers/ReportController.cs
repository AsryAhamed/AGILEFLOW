using Microsoft.AspNetCore.Mvc;

namespace AgileFlow.Controllers
{
    public class ReportController : Controller
    {
        public IActionResult Index() => View();
        public IActionResult Export() => View();
    }
}
