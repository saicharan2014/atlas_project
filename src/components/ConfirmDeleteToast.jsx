import { toast } from "react-toastify";

export const confirmDelete = ({ message, onConfirm }) => {
  toast(
    ({ closeToast }) => (
      <div>
        <p className="mb-2 font-medium">{message}</p>

        <div className="flex gap-2 justify-end">
          <button
            className="bg-red-500 px-3 py-1 text-white rounded hover:bg-red-600"
            onClick={() => {
              onConfirm();
              closeToast();
            }}
          >
            Yes
          </button>

          <button
            className="bg-gray-300 px-3 py-1 rounded hover:bg-gray-400"
            onClick={closeToast}
          >
            Cancel
          </button>
        </div>
      </div>
    ),
    { autoClose: false }
  );
};
