import { MapPin, Phone, Clock, Mail, Facebook, Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const Contact = () => {
  const contactInfo = [
    {
      icon: MapPin,
      title: "Địa chỉ",
      content: "Tam anh, Da Nang, Quang Nam, Vietnam",
      subContent: "Ngay trung tâm thành phố"
    },
    {
      icon: Phone,
      title: "Điện thoại",
      content: "0889 710 293",
      subContent: "Hotline đặt bàn 24/7"
    },
    {
      icon: Clock,
      title: "Giờ mở cửa",
      content: "24/7 - Mọi ngày trong tuần",
      subContent: "Phục vụ không nghỉ"
    },
    {
      icon: Mail,
      title: "Email",
      content: "info@nhahangDanang.com",
      subContent: "Gửi phản hồi cho chúng tôi"
    }
  ];

  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-gradient-card rounded-full text-primary font-medium mb-4">
            Liên hệ với chúng tôi
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Đặt Bàn &amp; 
            <span className="bg-gradient-hero bg-clip-text text-transparent"> Liên Hệ</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Hãy liên hệ với chúng tôi để đặt bàn hoặc nếu bạn có bất kỳ câu hỏi nào. 
            Chúng tôi luôn sẵn sàng phục vụ!
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Contact Information */}
          <div className="lg:col-span-1 space-y-6">
            {contactInfo.map((info, index) => (
              <Card 
                key={index} 
                className="p-6 hover:shadow-warm transition-all duration-300 border-2 hover:border-primary/20 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-0">
                  <div className="flex items-start gap-4">
                    <div className="bg-gradient-hero w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                      <info.icon className="h-6 w-6 text-primary-foreground" />
                    </div>
                    <div>
                      <h3 className="font-bold text-foreground mb-1">
                        {info.title}
                      </h3>
                      <p className="text-primary font-semibold mb-1">
                        {info.content}
                      </p>
                      <p className="text-muted-foreground text-sm">
                        {info.subContent}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            {/* Social Media */}
            <Card className="p-6 animate-fade-in" style={{ animationDelay: '0.4s' }}>
              <CardContent className="p-0">
                <h3 className="font-bold text-foreground mb-4">Theo dõi chúng tôi</h3>
                <div className="flex gap-4">
                  <button className="bg-gradient-hero w-12 h-12 rounded-lg flex items-center justify-center hover:opacity-90 transition-opacity">
                    <Facebook className="h-6 w-6 text-primary-foreground" />
                  </button>
                  <button className="bg-gradient-hero w-12 h-12 rounded-lg flex items-center justify-center hover:opacity-90 transition-opacity">
                    <Instagram className="h-6 w-6 text-primary-foreground" />
                  </button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card className="p-8 animate-scale-in border-2 hover:border-primary/20 transition-all duration-300">
              <CardContent className="p-0">
                <h3 className="text-2xl font-bold text-foreground mb-6">
                  Gửi tin nhắn cho chúng tôi
                </h3>
                
                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Họ và tên *
                      </label>
                      <Input 
                        placeholder="Nhập họ và tên của bạn"
                        className="border-2 focus:border-primary"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Số điện thoại *
                      </label>
                      <Input 
                        placeholder="Nhập số điện thoại"
                        className="border-2 focus:border-primary"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Email
                      </label>
                      <Input 
                        type="email"
                        placeholder="Nhập địa chỉ email"
                        className="border-2 focus:border-primary"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Số khách
                      </label>
                      <Input 
                        type="number"
                        placeholder="Số lượng khách"
                        className="border-2 focus:border-primary"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Tin nhắn
                    </label>
                    <Textarea 
                      placeholder="Ghi chú đặc biệt hoặc yêu cầu của bạn..."
                      rows={5}
                      className="border-2 focus:border-primary resize-none"
                    />
                  </div>

                  <Button 
                    size="lg" 
                    className="w-full bg-gradient-hero text-primary-foreground hover:opacity-90 py-6 text-lg font-semibold"
                  >
                    Gửi tin nhắn
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;