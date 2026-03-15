import { createServer } from 'node:http';

const server = createServer((req, res) => {

    const headers = {      
	'Access-Control-Allow-Origin': '*',      
	'Access-Control-Allow-Methods': 'OPTIONS, POST, GET',      
	'Access-Control-Max-Age': 2592000      
        }

	
   if (req.method === 'OPTIONS') 
	{ 
	  res.writeHead(204, headers); 
	  res.end(); 
	  return; 
	}
   if (req.url === '/favicon.ico') 
	{ 
	  res.writeHead(204); 
	  res.end(); 
	  return; 
	}
 
  const partesUrl = req.url.split('/');


  if (partesUrl.length >= 4 && partesUrl[1].toLowerCase() === 'multiplicacion') {

    const num1 = parseFloat(partesUrl[2]);

    const num2 = parseFloat(partesUrl[3]);

    const resultadoCalculo = num1 * num2;

    res.writeHead(200, headers);

    res.end(JSON.stringify({ "resultado": resultadoCalculo.toString() })); // [cite: 4]

  } else {

    res.writeHead(404, headers); res.end(JSON.stringify({ "error": "Ruta no encontrada" }));

  }

});
 
const PORT = process.env.PORT || 3003;
server.listen(PORT, '0.0.0.0', () => console.log(`Multiplicación (Path Params) en ${PORT}`));