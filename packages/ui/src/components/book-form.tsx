import {
	type BookSchema,
	type CreateBookSchema,
	createBookSchema,
} from "@books/api/schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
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

interface BookFormProps {
	book?: BookSchema;
	setModalOpen: (open: boolean) => void;
}

export function BookForm({ book, setModalOpen }: BookFormProps) {
	const bookForm = useForm<CreateBookSchema>({
		resolver: zodResolver(createBookSchema),
		defaultValues: {
			author: book?.author || "",
			year: book?.year || 2026,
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

	const onSubmit = (values: CreateBookSchema) => {
		if (book) {
			updateBookMutation.mutateAsync({
				id: book.id,
				author: values.author,
				title: values.title,
				year: values.year,
			});
		} else {
			createBookMutation.mutateAsync({
				author: values.author,
				title: values.title,
				year: values.year,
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
								<Input
									type="number"
									placeholder="Year"
									{...field}
									onChange={(e) => {
										// biome-ignore lint/correctness/useParseIntRadix: <Not needed in this context>
										field.onChange(parseInt(e.target.value));
									}}
								/>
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
