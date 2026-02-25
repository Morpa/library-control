import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
	component: IndexComponent,
});

function IndexComponent() {
	return (
		<div className="min-h-screen flex items-center justify-center bg-linear-to-b from-blue-50 to-blue-100">
			<div className="w-full max-w-3xl p-6 rounded-xl bg-white shadow-lg text-center">
				<h1 className="text-2xl font-semibold">Library Control</h1>
				<p className="text-gray-500 mt-2">Manage books with ease.</p>
			</div>
		</div>
	);
}
