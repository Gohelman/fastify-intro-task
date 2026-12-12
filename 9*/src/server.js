import fastify from "fastify";
import view from "@fastify/view";
import pug from "pug";
import formbody from "@fastify/formbody";
import yup from "yup";
import { generateId } from "./utils.js";

export default async () => {
  const app = fastify();

  const articles = [];

  await app.register(view, { engine: { pug } });
  await app.register(formbody);

  app.get("/", (req, res) => res.view("src/views/index"));

  app.get("/articles", (req, res) => {
    res.view("src/views/articles/index", { articles });
  });

  // BEGIN (write your solution here)
  const renderForm = (reply, article = {}, errors = {}) =>
    reply.view("src/views/articles/new", { article, errors });

  app.get("/articles/new", (req, reply) => renderForm(reply));

  app.post("/articles", ({ body }, reply) => {
    const { title = "", text = "" } = body;
    const errors = {};
    if (title.trim().length < 2) {
      errors.title = "Название не должно быть короче двух символов";
    } else if (articles.some((item) => item.title === title.trim())) {
      errors.title = "Статья с таким названием уже существует";
    }
    if (text.trim().length < 10) {
      errors.text = "Статья должна быть не короче 10 символов";
    }
    if (errors.title || errors.text) return renderForm(reply, body, errors);

    articles.push({ id: generateId(), title: title.trim(), text });
    return reply.redirect("/articles");
  });
  // END

  app.get("/articles/:id", (req, res) => {
    const article = articles.find(({ id }) => id === req.params.id);

    if (!article) {
      return res.status(404).send("article not found");
    }

    return res.view("src/views/articles/show", { article });
  });

  return app;
};
