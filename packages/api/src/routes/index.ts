import { Hono } from "hono";
import { cors } from "hono/cors";
import booksRoute from "./books.js";

const app = new Hono().use(cors()).route("books", booksRoute);

export type AppType = typeof app;

export default app;
