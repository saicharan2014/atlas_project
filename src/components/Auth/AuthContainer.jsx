export default function AuthContainer({ title, children }) {
  return (
    <div className="bg-white p-10 rounded-xl shadow-lg w-full max-w-md">
      <div className="flex flex-col items-center mb-8">
        <h2 className="text-3xl font-bold text-center">{title}</h2>
      </div>

      {children}
    </div>
  );
}
