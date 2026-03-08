const Modal = ({ onClose }) => {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
        <div className="bg-white rounded-lg shadow-lg p-6 max-w-md text-center">
          <h2 className="text-2xl font-bold mb-4">Are you excited to cook?</h2>
          <div className="flex justify-center gap-4">
            <button
              onClick={onClose}
              className="bg-green-500 text-white px-4 py-2 rounded-lg"
            >
              Yes
            </button>
            <button
              onClick={onClose}
              className="bg-pink-500 text-white px-4 py-2 rounded-lg"
            >
              YAAASSS
            </button>
          </div>
        </div>
      </div>
    );
  };
  
  export default Modal;
  