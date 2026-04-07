using Microsoft.AspNetCore.Mvc;
using webLoginApi.Controllers.dao;
using webLoginApi.Models;

namespace webLoginApi.Controllers
{
    [ApiController]
    [Route("Usuario")]
    public class UsuarioController : Controller
    {
        daoUsuario daoUsuario = new daoUsuario();

        [HttpPost("Login")]
        public dynamic Login(string email, string contrasenia)
        {
            Usuario usuario = daoUsuario.Login(email, contrasenia);

            if (usuario == null)
            {
                return BadRequest("Usuario o contraseña incorrectos");
            }

            var data = new Dictionary<string, object>
            {
                { "Success", true },
                { "Data", usuario }
            };

            return Ok(data);
        }

        [HttpPost("Insertar")]
        public dynamic Insertar(string nombre, string apellido, string dni, string email, string contrasenia)
        {
            string resultado = daoUsuario.Insertar(nombre, apellido, dni, email, contrasenia);
            if (resultado.StartsWith("Error"))
            {
                return BadRequest(resultado);
            }

            var data = new Dictionary<string, object>
            {
                { "Success", true },
                { "Data", resultado }
            };

            return Ok(data);
        }
    }
}
