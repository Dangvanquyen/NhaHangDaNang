import { useState } from "react";
import { Plus, Edit, Trash2, Star, Eye } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import phoImage from "@/assets/pho-dish.jpg";
import springRollsImage from "@/assets/spring-rolls.jpg";
import banhMiImage from "@/assets/banh-mi.jpg";

const AdminMenus = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const menuItems = [
    {
      id: 1,
      name: "Phở Bò Tái",
      description: "Phở truyền thống với nước dùng niêu âm ấm, thịt bò tái mềm",
      price: 85000,
      category: "Món chính",
      image: phoImage,
      rating: 4.9,
      orders: 156,
      status: "Có sẵn"
    },
    {
      id: 2,
      name: "Gỏi Cuốn Tôm Thịt",
      description: "Gỏi cuốn tươi mát với tôm, thịt và rau sống",
      price: 65000,
      category: "Khai vị",
      image: springRollsImage,
      rating: 4.8,
      orders: 89,
      status: "Có sẵn"
    },
    {
      id: 3,
      name: "Bánh Mì Thịt Nướng",
      description: "Bánh mì giòn rụm với thịt nướng thơm phức",
      price: 45000,
      category: "Món chính",
      image: banhMiImage,
      rating: 4.7,
      orders: 201,
      status: "Hết hàng"
    }
  ];

  const filteredItems = menuItems.filter(item =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Quản lý món ăn</h1>
          <p className="text-muted-foreground">Quản lý thực đơn và món ăn</p>
        </div>
        <Button className="bg-gradient-hero text-primary-foreground hover:opacity-90">
          <Plus className="h-4 w-4 mr-2" />
          Thêm món mới
        </Button>
      </div>

      {/* Search and Filters */}
      <div className="flex gap-4">
        <Input
          placeholder="Tìm kiếm món ăn..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="max-w-md"
        />
        <Button variant="outline">Lọc theo danh mục</Button>
        <Button variant="outline">Sắp xếp</Button>
      </div>

      {/* Menu Items Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item) => (
          <Card key={item.id} className="overflow-hidden border-2 hover:border-primary/20 transition-all duration-300 hover:shadow-warm">
            <div className="relative">
              <img 
                src={item.image} 
                alt={item.name}
                className="w-full h-48 object-cover"
              />
              <Badge 
                className={`absolute top-2 right-2 ${
                  item.status === 'Có sẵn' ? 'bg-green-500' : 'bg-red-500'
                }`}
              >
                {item.status}
              </Badge>
            </div>
            
            <CardContent className="p-4">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-bold text-lg text-foreground">{item.name}</h3>
                <span className="text-lg font-bold text-primary">
                  {item.price.toLocaleString()}đ
                </span>
              </div>

              <p className="text-muted-foreground text-sm mb-3 line-clamp-2">
                {item.description}
              </p>

              <div className="flex items-center justify-between mb-4">
                <Badge variant="outline">{item.category}</Badge>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-warm-gold text-warm-gold" />
                    <span>{item.rating}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Eye className="h-4 w-4" />
                    <span>{item.orders} đơn</span>
                  </div>
                </div>
              </div>

              <div className="flex gap-2">
                <Button size="sm" variant="outline" className="flex-1">
                  <Edit className="h-4 w-4 mr-1" />
                  Sửa
                </Button>
                <Button size="sm" variant="outline" className="text-destructive border-destructive hover:bg-destructive hover:text-destructive-foreground">
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4 text-center">
          <div className="text-2xl font-bold text-foreground">124</div>
          <div className="text-sm text-muted-foreground">Tổng món ăn</div>
        </Card>
        <Card className="p-4 text-center">
          <div className="text-2xl font-bold text-green-600">98</div>
          <div className="text-sm text-muted-foreground">Có sẵn</div>
        </Card>
        <Card className="p-4 text-center">
          <div className="text-2xl font-bold text-red-600">26</div>
          <div className="text-sm text-muted-foreground">Hết hàng</div>
        </Card>
        <Card className="p-4 text-center">
          <div className="text-2xl font-bold text-primary">4.7</div>
          <div className="text-sm text-muted-foreground">Đánh giá TB</div>
        </Card>
      </div>
    </div>
  );
};

export default AdminMenus;