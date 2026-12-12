import fastify from "fastify";
import getCompanies from "./utils.js";

export default () => {
  const app = fastify();

  const companies = getCompanies();

  // BEGIN (write your solution here)
  const byId = new Map(companies.map((company) => [company.id, company]));

  app.get("/companies/:id", async ({ params }, reply) => {
    const company = byId.get(params.id);
    return company ?? reply.code(404).send("Company not found");
  });
  // END

  return app;
};
