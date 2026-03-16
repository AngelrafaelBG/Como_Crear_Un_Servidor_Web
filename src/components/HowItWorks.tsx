import { Globe, Server, CheckCircle, Zap } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      number: 1,
      title: 'Solicitud del Cliente',
      description: 'Cuando un usuario introduce una URL en su navegador, este envía una solicitud HTTP al servidor web. Esta solicitud puede ser de tipo GET (para obtener contenido) o POST (para enviar datos).',
      icon: Globe,
      color: 'blue'
    },
    {
      number: 2,
      title: 'Resolución DNS',
      description: 'El navegador traduce la URL en una dirección IP mediante un servidor DNS, que identifica físicamente al servidor donde está alojada la página.',
      icon: Server,
      color: 'cyan'
    },
    {
      number: 3,
      title: 'Procesamiento de la Solicitud',
      description: 'El servidor web recibe la solicitud, interpreta lo que se está pidiendo (por ejemplo, una página HTML, una imagen o un archivo dinámico) y busca los recursos necesarios. Si la página es dinámica, puede ejecutar scripts o consultar bases de datos.',
      icon: Zap,
      color: 'emerald'
    },
    {
      number: 4,
      title: 'Respuesta al Cliente',
      description: 'El servidor envía los archivos solicitados (HTML, CSS, JavaScript, imágenes, etc.) de vuelta al navegador mediante una respuesta HTTP. Si todo está correcto, devuelve un código de estado como 200 OK; si no encuentra la página, devuelve 404 Not Found.',
      icon: CheckCircle,
      color: 'teal'
    },
    {
      number: 5,
      title: 'Renderizado en el Navegador',
      description: 'El navegador recibe los archivos, los interpreta y los muestra como una página web visual y funcional para el usuario.',
      icon: Globe,
      color: 'indigo'
    }
  ];

  const colorMap: { [key: string]: { bg: string; border: string; text: string; icon: string } } = {
    blue: { bg: 'bg-blue-50', border: 'border-blue-200', text: 'text-blue-600', icon: 'bg-blue-100' },
    cyan: { bg: 'bg-cyan-50', border: 'border-cyan-200', text: 'text-cyan-600', icon: 'bg-cyan-100' },
    emerald: { bg: 'bg-emerald-50', border: 'border-emerald-200', text: 'text-emerald-600', icon: 'bg-emerald-100' },
    teal: { bg: 'bg-teal-50', border: 'border-teal-200', text: 'text-teal-600', icon: 'bg-teal-100' },
    indigo: { bg: 'bg-indigo-50', border: 'border-indigo-200', text: 'text-indigo-600', icon: 'bg-indigo-100' },
  };

  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-800 mb-4">
            Cómo Funciona un Servidor Web
          </h2>
          <div className="w-24 h-1 bg-blue-500 mx-auto mb-4"></div>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Un servidor web funciona mediante una secuencia clara de pasos que permiten mostrar páginas web al usuario.
          </p>
        </div>

        <div className="space-y-6">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const colors = colorMap[step.color];

            return (
              <div
                key={index}
                className={`border-l-4 ${colors.border} ${colors.bg} rounded-r-lg p-8 hover:shadow-lg transition-shadow`}
              >
                <div className="flex items-start space-x-6">
                  <div className="flex-shrink-0">
                    <div className={`flex items-center justify-center h-16 w-16 rounded-full ${colors.icon}`}>
                      <Icon className={`h-8 w-8 ${colors.text}`} />
                    </div>
                  </div>
                  <div className="flex-grow">
                    <div className="flex items-center space-x-4 mb-2">
                      <span className={`inline-block px-3 py-1 rounded-full text-sm font-bold ${colors.text} ${colors.bg}`}>
                        Paso {step.number}
                      </span>
                      <h3 className={`text-2xl font-bold ${colors.text}`}>
                        {step.title}
                      </h3>
                    </div>
                    <p className="text-slate-700 text-lg leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>

                {index < steps.length - 1 && (
                  <div className="flex justify-center mt-6">
                    <div className="text-4xl text-slate-300">↓</div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-16 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-8 border border-blue-200">
          <h3 className="text-2xl font-bold text-slate-800 mb-4">
            El Flujo Completo en Tiempo Real
          </h3>
          <p className="text-slate-700 text-lg leading-relaxed mb-4">
            Todo este proceso ocurre en milisegundos. Cuando escribes una URL y presionas Enter, tu navegador inicia
            una serie de operaciones coordinadas: primero resuelve la dirección IP del servidor, luego envía la solicitud HTTP,
            el servidor la procesa, devuelve los archivos necesarios, y finalmente tu navegador los renderiza en pantalla.
            Es un ciclo de comunicación constantemente repetido cada vez que cargas una página o interactúas con una aplicación web.
          </p>
          <div className="bg-white rounded-lg p-6">
            <p className="text-slate-800 font-semibold mb-2">Dato interesante:</p>
            <p className="text-slate-700">
              Los servidores web modernos pueden manejar miles de solicitudes simultáneamente gracias a técnicas de
              concurrencia, permitiendo que millones de usuarios accedan a un sitio web al mismo tiempo sin que uno interfiera con otro.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
