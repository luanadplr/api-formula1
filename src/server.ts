import fastify from "fastify";
import cors from "@fastify/cors";
import { teams } from "./data/teams";
import { drivers } from "./data/drivers";

const server = fastify({ logger: true });

// # Configuração do cors, todas as origens podem acessar a API pelo método GET

server.register(cors, {
  origin: "*",
  methods: ["GET"],
});

// # Métodos GET para listar teams (equipes) e drivers (pilotos)

server.get("/teams", async (request, response) => {
  response.type("application/json").code(200);
  return { teams };
});

server.get("/drivers", async (request, response) => {
  response.type("application/json").code(200);
  return { drivers };
});

// # Filtrar o piloto pelo id
// # interface DriverParams para criar um modelo de paramêtros dessa rota

interface DriverParams {
  id: string;
}

server.get<{ Params: DriverParams }>(
  "/drivers/:id",
  async (request, response) => {
    const id = parseInt(request.params.id);
    const driver = drivers.find((d) => d.idDriver === id);

    if (!driver) {
      response.type("application/json").code(404);
      return { message: "Driver not found" };
    } else {
      response.type("application/json").code(200);
      return { driver };
    }
  },
);

// # Escutar uma porta

server.listen({ port: 3333 }, () => {
  console.log("SERVER INIT");
});
