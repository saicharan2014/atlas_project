export default function AuthContainer({ title, children }) {
  return (
    <div className="d-flex justify-content-center align-items-center h-100 w-100 p-5">
      <div className="d-flex flex-column w-100 p-5 ">
        <div className="mb-4">
          <h2 className="text-center fw-bold">{title}</h2>
        </div>
        {children}
      </div>
    </div>
  );
}
