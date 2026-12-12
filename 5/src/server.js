import fastify from "fastify";
import view from "@fastify/view";
import pug from "pug";
import getUsers from "./utils.js";

export default async () => {
  const app = fastify();

  const users = getUsers();

  // BEGIN (write your solution here)
  await app.register(view, { engine: { pug } });

  app.get("/users", (req, reply) => reply.view("src/views/users/index", { users }));

  app.get("/users/:id", ({ params }, reply) => {
    const user = users.find((item) => item.id === params.id);
    if (!user) return reply.code(404).send("User not found");
    return reply.view("src/views/users/show", { user });
  });
  // END

  return app;
};
