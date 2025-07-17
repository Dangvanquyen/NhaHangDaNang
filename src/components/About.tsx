import { Award, Heart, Users, Clock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const About = () => {
  const achievements = [
    {
      icon: Award,
      title: "25+ Năm Kinh Nghiệm",
      description: "Hơn 25 năm phục vụ những món ăn Việt Nam đích thực"
    },
    {
      icon: Heart,
      title: "Công Thức Gia Truyền",
      description: "Những công thức nấu ăn được truyền qua nhiều thế hệ"
    },
    {
      icon: Users,
      title: "100,000+ Khách Hàng",
      description: "Hơn 100,000 khách hàng hài lòng và quay lại"
    },
    {
      icon: Clock,
      title: "Phục Vụ 24/7",
      description: "Mở cửa phục vụ quý khách 24 giờ trong ngày"
    }
  ];

  return (
    <section id="about" className="py-20 bg-gradient-card">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="animate-fade-in">
            <div className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full font-medium mb-6">
              Về chúng tôi
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
              Hành Trình
              <span className="bg-gradient-hero bg-clip-text text-transparent"> Ẩm Thực</span>
              <br />Việt Nam
            </h2>

            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                Nhà hàng Sài Gòn được thành lập từ năm 1998 với sứ mệnh mang đến 
                cho thực khách những trải nghiệm ẩm thực Việt Nam đích thực nhất. 
                Chúng tôi tự hào về những công thức nấu ăn gia truyền được 
                truyền qua nhiều thế hệ.
              </p>
              
              <p>
                Với đội ngũ đầu bếp giàu kinh nghiệm và đam mê, chúng tôi cam kết 
                chỉ sử dụng những nguyên liệu tươi ngon nhất, được chọn lọc kỹ càng 
                từ các vùng miền khắp Việt Nam để tạo nên những món ăn tinh túy.
              </p>

              <p>
                Không gian nhà hàng được thiết kế ấm cúng, mang đậm nét văn hóa 
                truyền thống Việt Nam, tạo cảm giác thân thiện và gần gũi cho 
                mọi thực khách khi đến với chúng tôi.
              </p>
            </div>
          </div>

          {/* Achievements Grid */}
          <div className="grid grid-cols-2 gap-6 animate-scale-in">
            {achievements.map((achievement, index) => (
              <Card 
                key={index} 
                className="text-center p-6 hover:shadow-warm transition-all duration-300 border-2 hover:border-primary/20"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-0">
                  <div className="bg-gradient-hero w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <achievement.icon className="h-8 w-8 text-primary-foreground" />
                  </div>
                  <h3 className="font-bold text-foreground mb-2 text-lg">
                    {achievement.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {achievement.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;