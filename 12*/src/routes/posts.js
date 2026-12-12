import _ from "lodash";

export default (app) => {
  const posts = [];

  // для этого упражнения этого достаточно, но в реальных упражнениях так делать не надо:
  const generateId = () => (posts.length + 1).toString();

  app.get("/posts/:id", (req, res) => {
    const post = posts.find(({ id }) => id === req.params.id);

    if (!post) {
      res.status(404).send("Post not found");
      return;
    }
    res.view("src/views/posts/show", { post });
  });

  app.get("/posts", (req, res) => {
    let page = parseInt(req.query.page || 1, 10);
    const per = 5;
    const chunked = _.chunk(posts, per);
    page = page < 0 ? 1 : page;
    const previousPage = page === 1 ? 1 : page - 1;
    const nextPage = page > chunked.length ? chunked.length : page + 1;

    const data = {
      posts: page <= chunked.length ? chunked[page - 1] : [],
      page,
      previousPage,
      nextPage,
    };

    res.view("src/views/posts/index", data);
  });

  app.post("/posts", (req, res) => {
    const post = {
      title: req.body.title,
      body: req.body.body,
      id: generateId(),
    };

    posts.push(post);

    res.redirect("/posts");
  });

  // BEGIN (write your solution here)
  app.get("/posts/new", (req, reply) =>
    reply.view("src/views/posts/new", { post: {} })
  );

  const findPost = (id) => posts.find((post) => post.id === id);

  app.get("/posts/:id/edit", ({ params }, reply) => {
    const post = findPost(params.id);
    if (!post) return reply.code(404).send("Post not found");
    return reply.view("src/views/posts/edit", { post, errors: {} });
  });

  app.post("/posts/:id", ({ params, body }, reply) => {
    const post = findPost(params.id);
    if (!post) return reply.code(404).send("Post not found");

    const draft = { id: post.id, title: body.title ?? "", body: body.body ?? "" };
    const errors = {};
    if (!draft.title.trim()) errors.title = "Заполните название";
    if (!draft.body.trim()) errors.body = "Введите текст поста";
    if (errors.title || errors.body) {
      return reply.view("src/views/posts/edit", { post: draft, errors });
    }
    Object.assign(post, draft);
    return reply.redirect("/posts");
  });
  // END
};
