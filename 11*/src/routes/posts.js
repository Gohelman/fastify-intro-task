import _ from "lodash";
import generatePosts from "../utils.js";

export default (app) => {
  const posts = generatePosts();

  // BEGIN (write your solution here)
  const pageSize = 5;

  app.get("/posts", ({ query }, reply) => {
    const page = Math.max(1, _.toInteger(query.page) || 1);
    const start = (page - 1) * pageSize;
    return reply.view("src/views/posts/index", {
      posts: posts.slice(start, start + pageSize),
      previous: Math.max(1, page - 1),
      next: page + 1,
    });
  });

  app.get("/posts/:id", ({ params }, reply) => {
    const post = posts.find((item) => item.id === params.id);
    if (!post) return reply.code(404).send("Page not found");
    return reply.view("src/views/posts/show", { post });
  });
  // END
};
