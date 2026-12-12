import fastify from "fastify";
import view from "@fastify/view";
import pug from "pug";
import getUsers from "./utils.js";

export default async () => {
  const app = fastify();

  const users = getUsers();

  await app.register(view, { engine: { pug } });

  app.get("/", (req, res) => res.view("src/views/index"));

  // BEGIN (write your solution here)
  app.get("/users", ({ query }, reply) => {
    const term = String(query.term ?? "");
    const needle = term.toLowerCase();
    const matches = users.filter(({ username }) =>
      username.toLowerCase().includes(needle)
    );
    return reply.view("src/views/users/index", { term, users: matches });
  });
  // END

  app.get("/users/:id", (req, res) => {
    const user = users.find(({ id }) => id === req.params.id);

    if (!user) {
      return res.status(404).send("User not found");
    }

    return res.view("src/views/users/show", { user });
  });

  return app;
};
