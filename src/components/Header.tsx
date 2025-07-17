import { useState } from "react";
import { Menu, X, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const menuItems = [
    { name: "Trang chủ", href: "#home" },
    { name: "Thực đơn", href: "#menu" },
    { name: "Giới thiệu", href: "#about" },
    { name: "Liên hệ", href: "#contact" },
    { name: "Admin", href: "/admin" },
  ];

  return (
    <header className="bg-background/95 backdrop-blur-sm border-b border-border sticky top-0 z-50">
      <div className="container mx-auto px-4">
        {/* Top bar */}
        <div className="hidden md:flex justify-between items-center py-2 border-b border-border/50">
          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4" />
              <span>0123 456 789</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              <span>123 Nguyễn Huệ, Quận 1, TP.HCM</span>
            </div>
          </div>
          <Button size="sm" className="bg-gradient-hero text-primary-foreground hover:opacity-90">
            Đặt bàn ngay
          </Button>
        </div>

        {/* Main header */}
        <div className="flex justify-between items-center py-4">
          <div className="text-2xl font-bold text-primary">
            <span className="bg-gradient-hero bg-clip-text text-transparent">
              Nhà Hàng Sài Gòn
            </span>
          </div>

          {/* Desktop menu */}
          <nav className="hidden md:flex items-center gap-8">
            {menuItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-foreground hover:text-primary transition-colors font-medium"
              >
                {item.name}
              </a>
            ))}
          </nav>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 hover:bg-muted rounded-lg transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden pb-4 border-t border-border">
            <nav className="flex flex-col gap-4 pt-4">
              {menuItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-foreground hover:text-primary transition-colors font-medium py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </a>
              ))}
              <Button className="bg-gradient-hero text-primary-foreground hover:opacity-90 mt-2">
                Đặt bàn ngay
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;