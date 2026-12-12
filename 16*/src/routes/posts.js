import generateId from "../utils.js";

export default (app) => {
  const posts = [];

  app.get("/posts/new", (req, res) => res.view("src/views/posts/new"));

  app.get("/posts/:id", (req, res) => {
    const post = posts.find(({ id }) => id === req.params.id);

    if (!post) {
      res.status(404).send("Post not found");
      return;
    }
    res.view("src/views/posts/show", { post });
  });

  // BEGIN (write your solution here)
  app.post("/posts", (req, reply) => {
    const { title = "", body } = req.body;
    if (title.trim().length < 2) {
      req.flash("warning", "Ошибка создания поста!");
    } else {
      posts.push({ id: generateId(), title: title.trim(), body });
      req.flash("success", "Пост был успешно создан!");
    }
    return reply.redirect("/posts");
  });

  app.get("/posts", (req, reply) =>
    reply.view("src/views/posts/index", { posts, flash: reply.flash() })
  );
  // END
};
