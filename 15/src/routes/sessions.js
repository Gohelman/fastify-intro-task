import generateUsers, { decrypt } from "../utils.js";

export default (app) => {
  const users = generateUsers();

  // BEGIN (write your solution here)
  const loginForm = "src/views/sessions/new";
  app.get("/sessions/new", (req, reply) => reply.view(loginForm));

  app.post("/sessions", async (req, reply) => {
    const { username, password } = req.body;
    const user = users.find((item) => item.username === username);
    if (!user || decrypt(user.password) !== password) {
      return reply.view(loginForm, { username, error: "Wrong username or password" });
    }
    await req.session.regenerate();
    req.session.username = user.username;
    return reply.redirect("/");
  });

  app.post("/sessions/delete", async (req, reply) => {
    await req.session.destroy();
    return reply.redirect("/");
  });
  // END
};
