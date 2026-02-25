import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { submitBook, updateBook } from "@/data/books";
import { queryClient } from "@/main";
import { Button } from "./ui/button";
import {
	Form,
	FormControl,
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
} from "./ui/form";
import { Input } from "./ui/input";

const bookSchema = z.object({
	id: z.optional(z.number()),
	title: z.string().min(1, "Title should be at least 1 character long"),
	year: z.coerce.number().int().min(0, "Year should be a positive integer"),
	author: z
		.string()
		.min(1, "Author should be at least 1 character long")
		.max(100, "Author should be at most 100 characters long"),
});

export type Book = z.infer<typeof bookSchema>;

interface BookFormProps {
	book?: Book;
	setModalOpen: (open: boolean) => void;
}

export function BookForm({ book, setModalOpen }: BookFormProps) {
	const bookForm = useForm<z.infer<typeof bookSchema>>({
		// biome-ignore lint/suspicious/noExplicitAny: <This is a Zod/resolver version mismatch. Quick local fix: cast the schema when calling zodResolver.>
		resolver: zodResolver(bookSchema as any),
		defaultValues: {
			id: book?.id || undefined,
			author: book?.author || "",
			year: book?.year || undefined,
			title: book?.title || "",
		},
	});

	useEffect(() => {
		bookForm.reset(book);
	}, [book, bookForm.reset]);

	const createBookMutation = useMutation({
		mutationFn: submitBook,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["books"] });
			setModalOpen(false);
		},
	});

	const updateBookMutation = useMutation({
		mutationFn: updateBook,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["books"] });
			setModalOpen(false);
		},
	});

	const onSubmit = (data: z.infer<typeof bookSchema>) => {
		if (data.id) {
			updateBookMutation.mutateAsync({
				author: data.author,
				title: data.title,
				year: data.year,
				id: data.id,
			});
		} else {
			createBookMutation.mutateAsync({
				author: data.author,
				title: data.title,
				year: data.year,
			});
		}
	};

	return (
		<Form {...bookForm}>
			<form onSubmit={bookForm.handleSubmit(onSubmit)}>
				<FormField
					control={bookForm.control}
					name="title"
					render={({ field }) => (
						<FormItem className="py-3">
							<FormLabel>Title</FormLabel>
							<FormControl>
								<Input placeholder="Title" {...field} />
							</FormControl>
							<FormMessage />
						</FormItem>
					)}
				/>

				<FormField
					control={bookForm.control}
					name="author"
					render={({ field }) => (
						<FormItem className="py-3">
							<FormLabel>Author</FormLabel>
							<FormControl>
								<Input placeholder="Author" {...field} />
							</FormControl>
							<FormMessage />
						</FormItem>
					)}
				/>

				<FormField
					control={bookForm.control}
					name="year"
					render={({ field }) => (
						<FormItem className="py-3">
							<FormLabel>Year</FormLabel>
							<FormControl>
								<Input type="number" placeholder="Year" {...field} />
							</FormControl>
							<FormMessage />
						</FormItem>
					)}
				/>

				<div className="pt-3">
					<Button className="py-3" type="submit">
						Submit
					</Button>
				</div>
			</form>
		</Form>
	);
}
