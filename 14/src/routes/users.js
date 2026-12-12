import { generateToken, buildIdGenerator } from "../utils.js";

export default (app) => {
  const users = [];

  const generateId = buildIdGenerator();

  app.get("/users/new", (req, res) => res.view("src/views/users/new"));

  // BEGIN (write your solution here)
  app.post("/users", ({ body }, reply) => {
    const { firstName, lastName, email } = body;
    const id = generateId();
    const token = generateToken();
    users.push({ id, firstName, lastName, email, token });
    reply.setCookie("token", token, { path: "/", httpOnly: true, sameSite: "lax" });
    return reply.redirect(`/users/${id}`);
  });

  app.get("/users/:id", ({ params, cookies }, reply) => {
    const user = users.find((item) => item.id === params.id);
    if (!user || user.token !== cookies.token) {
      return reply.code(404).send("User not found");
    }
    return reply.view("src/views/users/show", { user });
  });
  // END
};
