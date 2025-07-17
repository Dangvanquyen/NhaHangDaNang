import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-deep-brown text-cream">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-warm-gold to-rich-red bg-clip-text text-transparent">
              Nhà Hàng Sài Gòn
            </h3>
            <p className="text-cream/80 mb-6 leading-relaxed">
              Mang đến cho bạn những trải nghiệm ẩm thực Việt Nam đích thực 
              với hương vị truyền thống được truyền qua nhiều thế hệ.
            </p>
            <div className="flex gap-4">
              <button className="bg-gradient-hero w-10 h-10 rounded-lg flex items-center justify-center hover:opacity-90 transition-opacity">
                <Facebook className="h-5 w-5 text-primary-foreground" />
              </button>
              <button className="bg-gradient-hero w-10 h-10 rounded-lg flex items-center justify-center hover:opacity-90 transition-opacity">
                <Instagram className="h-5 w-5 text-primary-foreground" />
              </button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-4">Liên kết nhanh</h4>
            <ul className="space-y-3">
              <li><a href="#home" className="text-cream/80 hover:text-warm-gold transition-colors">Trang chủ</a></li>
              <li><a href="#menu" className="text-cream/80 hover:text-warm-gold transition-colors">Thực đơn</a></li>
              <li><a href="#about" className="text-cream/80 hover:text-warm-gold transition-colors">Giới thiệu</a></li>
              <li><a href="#contact" className="text-cream/80 hover:text-warm-gold transition-colors">Liên hệ</a></li>
              <li><a href="#" className="text-cream/80 hover:text-warm-gold transition-colors">Chính sách</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-bold text-lg mb-4">Thông tin liên hệ</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-warm-gold mt-0.5 flex-shrink-0" />
                <span className="text-cream/80">123 Nguyễn Huệ, Quận 1, TP.HCM</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-warm-gold flex-shrink-0" />
                <span className="text-cream/80">0123 456 789</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-warm-gold flex-shrink-0" />
                <span className="text-cream/80">info@nhahangaigon.com</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="h-5 w-5 text-warm-gold mt-0.5 flex-shrink-0" />
                <span className="text-cream/80">Mở cửa 24/7<br />Phục vụ không nghỉ</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-bold text-lg mb-4">Nhận tin khuyến mãi</h4>
            <p className="text-cream/80 mb-4">
              Đăng ký để nhận những ưu đãi đặc biệt và tin tức mới nhất từ chúng tôi.
            </p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Email của bạn"
                className="flex-1 px-4 py-2 rounded-lg bg-cream/10 border border-cream/20 text-cream placeholder:text-cream/60 focus:outline-none focus:border-warm-gold"
              />
              <button className="bg-gradient-hero px-4 py-2 rounded-lg text-primary-foreground font-medium hover:opacity-90 transition-opacity">
                Đăng ký
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-cream/20 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-cream/60 text-center md:text-left">
            © 2024 Nhà Hàng Sài Gòn. All rights reserved.
          </p>
          <p className="text-cream/60 flex items-center gap-2">
            Made with <Heart className="h-4 w-4 text-rich-red fill-current" /> in Vietnam
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;