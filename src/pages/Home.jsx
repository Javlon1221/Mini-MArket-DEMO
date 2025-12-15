import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center">
      <h1 className="text-4xl font-bold mb-8">Mini Market Place</h1>
      <div className="flex gap-4">
        <Link 
          to="/products" 
          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          Mahsulotlarni ko'rish
        </Link>
        <Link 
          to="/wishlist" 
          className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
        >
          Sevimlilar ro'yxati
        </Link>
      </div>
    </div>
  );
};

export default Home;