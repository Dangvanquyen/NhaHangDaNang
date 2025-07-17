import { ArrowRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-restaurant.jpg";

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-overlay"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4">
        <div className="max-w-2xl text-white">
          <div className="flex items-center gap-2 mb-4 animate-fade-in">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-warm-gold text-warm-gold" />
              ))}
            </div>
            <span className="text-warm-gold font-medium">Nhà hàng được yêu thích nhất</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-slide-up leading-tight">
            Hương Vị
            <span className="block bg-gradient-to-r from-warm-gold to-rich-red bg-clip-text text-transparent">
              Việt Nam
            </span>
            Đích Thực
          </h1>

          <p className="text-xl md:text-2xl mb-8 text-gray-200 animate-fade-in leading-relaxed">
            Khám phá những món ăn truyền thống Việt Nam được chế biến từ 
            những nguyên liệu tươi ngon nhất và công thức gia truyền.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 animate-scale-in">
            <Button 
              size="lg" 
              className="bg-gradient-hero text-primary-foreground hover:opacity-90 px-8 py-6 text-lg font-semibold"
            >
              Khám phá thực đơn
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            
            <Button 
              size="lg" 
              variant="outline" 
              className="border-white text-white hover:bg-white hover:text-foreground px-8 py-6 text-lg font-semibold"
            >
              Đặt bàn ngay
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;