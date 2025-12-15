import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 text-center px-4">
      <h1 className="text-7xl font-bold text-gray-800">404</h1>
      <p className="mt-4 text-xl text-gray-600">
        Sahifa topilmadi
      </p>
      <p className="mt-2 text-gray-500">
        Siz qidirayotgan sahifa mavjud emas yoki o‘chirilgan.
      </p>

      <Link
        to="/"
        className="mt-6 inline-block px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
      >
        Bosh sahifaga qaytish
      </Link>
    </div>
  );
};

export default NotFound;
