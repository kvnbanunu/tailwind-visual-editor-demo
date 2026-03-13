import TailwindEditor from "./TailwindEditor";

export default function App() {
  return (
    <>
      <TailwindEditor />

      <div className="p-10 space-y-6">
        <h1 className="text-3xl font-bold text-blue-600">
          Tailwind Live Editor Demo
        </h1>

        <button className="bg-blue-500 text-white px-4 py-2 rounded">
          Button
        </button>

        <div className="p-6 bg-green-300 rounded shadow">Card Component</div>

        <p className="text-lg text-purple-600">
          Try clicking this text and changing its color class.
        </p>
      </div>
    </>
  );
}
