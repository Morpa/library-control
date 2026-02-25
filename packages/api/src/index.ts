import "dotenv/config";
import { serve } from "@hono/node-server";
import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/node-postgres";
import { Hono } from "hono";
import { booksTable } from "./db/schema.js";

const app = new Hono();

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
	throw new Error(
		"DATABASE_URL is not set. Set it in your environment before starting the API.",
	);
}

const db = drizzle(databaseUrl);

app.get("/books", async (c) => {
	const result = await db.select().from(booksTable);

	return c.json(result);
});

app.get("/book/:bookId", async (c) => {
	const bookId = Number(c.req.param("bookId"));

	const book = await db
		.select()
		.from(booksTable)
		.where(eq(booksTable.id, bookId));

	if (book.length === 0) {
		return c.json(
			{ message: `Book with ID ${bookId} not found` },
			{ status: 404 },
		);
	}

	return c.json({ book: book[0] }, { status: 200 });
});

app.post("/book", async (c) => {
	const body = await c.req.json();

	const newBook: typeof booksTable.$inferInsert = {
		title: body.title,
		year: body.year,
		author: body.author,
	};

	const result = await db.insert(booksTable).values(newBook).returning();

	return c.json(result, { status: 200 });
});

app.put("/book/:bookId", async (c) => {
	const bookId = Number(c.req.param("bookId"));
	const body = await c.req.json();

	const updatedBook: Partial<typeof booksTable.$inferInsert> = {
		title: body.title,
		year: body.year,
		author: body.author,
	};

	const result = await db
		.update(booksTable)
		.set(updatedBook)
		.where(eq(booksTable.id, bookId))
		.returning();

	if (result.length === 0) {
		return c.json(
			{ message: `Book with ID ${bookId} not found` },
			{ status: 404 },
		);
	}

	return c.json(result[0], { status: 200 });
});

app.delete("/book/:bookId", async (c) => {
	const bookId = Number(c.req.param("bookId"));

	const result = await db
		.delete(booksTable)
		.where(eq(booksTable.id, bookId))
		.returning();

	if (result.length === 0) {
		return c.json(
			{ message: `Book with ID ${bookId} not found` },
			{ status: 404 },
		);
	}

	return c.json({ message: `Book with ID ${bookId} deleted` }, { status: 200 });
});

serve(
	{
		fetch: app.fetch,
		port: 3000,
	},
	(info) => {
		console.log(`Server is running on http://localhost:${info.port}`);
	},
);
