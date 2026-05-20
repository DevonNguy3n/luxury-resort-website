export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-2">
          <h2 className="text-2xl text-white font-semibold tracking-wider uppercase mb-6">Boma Resort</h2>
          <p className="mb-4">123 Đường Ven Biển, Nha Trang, Việt Nam</p>
          <p className="mb-4">Email: info@bomaresort.com</p>
          <p className="mb-4">Hotline: +84 123 456 789</p>
        </div>
        <div>
          <h3 className="text-white font-medium mb-6 uppercase tracking-wider">Khám phá</h3>
          <ul className="space-y-4 text-sm">
            <li><a href="/rooms" className="hover:text-white transition-colors">Về chúng tôi</a></li>
            <li><a href="/rooms" className="hover:text-white transition-colors">Phòng & Suite</a></li>
            <li><a href="/dining" className="hover:text-white transition-colors">Nhà hàng & Bar</a></li>
            <li><a href="/spa-wellness" className="hover:text-white transition-colors">Dịch vụ Spa</a></li>
          </ul>
        </div>
        <div>
          <h3 className="text-white font-medium mb-6 uppercase tracking-wider">Bản tin</h3>
          <p className="text-sm mb-4">Đăng ký để nhận ưu đãi mới nhất.</p>
          <form className="flex">
            <input type="email" placeholder="Email của bạn" className="bg-gray-800 text-white px-4 py-2 w-full focus:outline-none focus:ring-1 focus:ring-gray-500" />
            <button type="submit" className="bg-white text-gray-900 px-4 py-2 hover:bg-gray-200 transition-colors">Gửi</button>
          </form>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 lg:px-8 mt-16 pt-8 border-t border-gray-800 text-sm text-gray-500 flex flex-col md:flex-row justify-between">
        <p>&copy; {new Date().getFullYear()} Boma Resort. All rights reserved.</p>
        <div className="flex space-x-4 mt-4 md:mt-0">
          <a href="#" className="hover:text-white">Facebook</a>
          <a href="#" className="hover:text-white">Instagram</a>
        </div>
      </div>
    </footer>
  );
}
