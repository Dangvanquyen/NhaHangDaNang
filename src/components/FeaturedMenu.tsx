import { Star, Clock, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import phoImage from "@/assets/pho-dish.jpg";
import springRollsImage from "@/assets/spring-rolls.jpg";
import banhMiImage from "@/assets/banh-mi.jpg";

const FeaturedMenu = () => {
  const featuredDishes = [
    {
      id: 1,
      name: "Phở Bò Tái",
      description: "Phở truyền thống với nước dùng niêu âm ấm, thịt bò tái mềm và bánh phở dai ngon",
      price: "85.000đ",
      image: phoImage,
      rating: 4.9,
      cookTime: "15 phút",
      isPopular: true
    },
    {
      id: 2,
      name: "Gỏi Cuốn Tôm Thịt",
      description: "Gỏi cuốn tươi mát với tôm, thịt và rau sống, chấm với nước mắm chua ngọt",
      price: "65.000đ",
      image: springRollsImage,
      rating: 4.8,
      cookTime: "10 phút",
      isPopular: false
    },
    {
      id: 3,
      name: "Bánh Mì Thịt Nướng",
      description: "Bánh mì giòn rụm với thịt nướng thơm phức, đậu phộng và rau sống tươi mát",
      price: "45.000đ",
      image: banhMiImage,
      rating: 4.7,
      cookTime: "8 phút",
      isPopular: true
    }
  ];

  return (
    <section id="menu" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-gradient-card rounded-full text-primary font-medium mb-4">
            Thực đơn đặc biệt
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Món Ăn 
            <span className="bg-gradient-hero bg-clip-text text-transparent"> Nổi Bật</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Khám phá những món ăn được yêu thích nhất tại nhà hàng chúng tôi, 
            được chế biến từ những nguyên liệu tươi ngon và công thức truyền thống.
          </p>
        </div>

        {/* Menu Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredDishes.map((dish, index) => (
            <Card 
              key={dish.id} 
              className="group overflow-hidden border-2 hover:border-primary/20 transition-all duration-300 hover:shadow-warm animate-fade-in"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="relative overflow-hidden">
                {dish.isPopular && (
                  <div className="absolute top-4 left-4 z-10 bg-gradient-hero text-primary-foreground px-3 py-1 rounded-full text-sm font-semibold">
                    Phổ biến
                  </div>
                )}
                <img 
                  src={dish.image} 
                  alt={dish.name}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                    {dish.name}
                  </h3>
                  <span className="text-2xl font-bold text-primary">
                    {dish.price}
                  </span>
                </div>

                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {dish.description}
                </p>

                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-warm-gold text-warm-gold" />
                      <span className="text-sm font-medium">{dish.rating}</span>
                    </div>
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Clock className="h-4 w-4" />
                      <span className="text-sm">{dish.cookTime}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <Users className="h-4 w-4" />
                    <span className="text-sm">1-2 người</span>
                  </div>
                </div>

                <Button className="w-full bg-gradient-hero text-primary-foreground hover:opacity-90 font-semibold">
                  Đặt món ngay
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* View Full Menu Button */}
        <div className="text-center mt-12">
          <Button 
            size="lg" 
            variant="outline" 
            className="border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 py-6 text-lg font-semibold"
          >
            Xem thực đơn đầy đủ
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedMenu;