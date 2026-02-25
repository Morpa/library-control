import { zValidator } from "@hono/zod-validator";
import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/node-postgres";
import { Hono } from "hono";
import { createBookSchema, idSchema, updateBookSchema } from "../db/index.js";
import { booksTable } from "../db/schema.js";

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
	throw new Error(
		"DATABASE_URL is not set. Set it in your environment before starting the API.",
	);
}

const db = drizzle(databaseUrl);

const booksRoute = new Hono()
	.get("/", async (c) => {
		const books = await db.select().from(booksTable);
		return c.json(books, { status: 200 });
	})
	.get("/:id", zValidator("param", idSchema), async (c) => {
		const { id } = c.req.valid("param");

		console.log(id);

		const book = await db
			.select()
			.from(booksTable)
			.where(eq(booksTable.id, id));

		if (book.length === 0) {
			return c.json(`Book with ID ${id} not found`, { status: 404 });
		}

		return c.json(book, { status: 200 });
	})
	.post("/", zValidator("json", createBookSchema), async (c) => {
		const { author, title, year } = c.req.valid("json");

		const newBook: typeof booksTable.$inferInsert = {
			title,
			year,
			author,
		};

		const result = await db.insert(booksTable).values(newBook).returning();

		return c.json(result, { status: 200 });
	})
	.put(
		"/:id",
		zValidator("json", updateBookSchema),
		zValidator("param", idSchema),
		async (c) => {
			const { id } = c.req.valid("param");
			const data = c.req.valid("json");

			const result = await db
				.update(booksTable)
				.set(data)
				.where(eq(booksTable.id, id))
				.returning();

			if (result.length === 0) {
				return c.json(`Book with ID ${id} not found`, { status: 404 });
			}

			return c.json(result, { status: 200 });
		},
	)
	.delete("/:id", zValidator("param", idSchema), async (c) => {
		const { id } = c.req.valid("param");

		const result = await db
			.delete(booksTable)
			.where(eq(booksTable.id, id))
			.returning();

		if (result.length === 0) {
			return c.json(`Book with ID ${id} not found`, { status: 404 });
		}

		return c.json({ status: 200 });
	});

export default booksRoute;
