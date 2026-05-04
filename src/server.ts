import fastify from "fastify";
import { teams } from "./data/teams";
import { drivers } from "./data/drivers";

const server = fastify({ logger: true });

server.get("/teams", async (request, response) => {
  response.type("application/json").code(200);
  return { teams };
});

server.get("/drivers", async (request, response) => {
  response.type("application/json").code(200);
  return { drivers };
});

server.listen({ port: 3333 }, () => {
  console.log("SERVER INIT");
});
