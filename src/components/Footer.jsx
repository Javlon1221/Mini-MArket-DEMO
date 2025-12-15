const Footer = () => {
  return (
    <footer className="bg-gray-100 text-gray-700 py-8">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Mini Market haqida */}
        <div>
          <h2 className="text-xl font-bold mb-4">Mini Market</h2>
          <p className="text-gray-600">
            Biz sizga eng sifatli mahsulotlarni taqdim etamiz. Har kuni yangi chegirmalar va aksiyalar!
          </p>
        </div>

        {/* Kontakt */}
        <div>
          <h2 className="text-xl font-bold mb-4">Kontakt</h2>
          <ul className="text-gray-600">
            <li>📍 Manzil: Toshkent, Uzbekistan</li>
            <li>📞 Telefon: +998 90 123 45 67</li>
            <li>✉ Email: info@minimarket.uz</li>
          </ul>
        </div>

        {/* Ijtimoiy tarmoqlar */}
        <div>
          <h2 className="text-xl font-bold mb-4">Biz bilan bog'laning</h2>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-gray-800">Facebook</a>
            <a href="#" className="hover:text-gray-800">Instagram</a>
            <a href="#" className="hover:text-gray-800">Telegram</a>
          </div>
        </div>
      </div>

      {/* Footer past qismi */}
      <div className="mt-8 border-t border-gray-300 pt-4 text-center text-gray-500 text-sm">
        &copy; {new Date().getFullYear()} Mini Market. Barcha huquqlar himoyalangan.
      </div>
    </footer>
  );
};

export default Footer;
