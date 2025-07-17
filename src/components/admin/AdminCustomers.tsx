import { useState } from "react";
import { User, Phone, Mail, Star, Calendar, ShoppingBag } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

const AdminCustomers = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const customers = [
    {
      id: 1,
      name: "Nguyễn Văn A",
      email: "nguyenvana@email.com",
      phone: "0123456789",
      totalOrders: 25,
      totalSpent: 3250000,
      lastOrder: "2024-01-15",
      rating: 4.8,
      status: "VIP",
      joinDate: "2023-05-15"
    },
    {
      id: 2,
      name: "Trần Thị B",
      email: "tranthib@email.com",
      phone: "0987654321",
      totalOrders: 12,
      totalSpent: 1450000,
      lastOrder: "2024-01-12",
      rating: 4.6,
      status: "Thường",
      joinDate: "2023-08-20"
    },
    {
      id: 3,
      name: "Lê Văn C",
      email: "levanc@email.com",
      phone: "0369258147",
      totalOrders: 45,
      totalSpent: 6780000,
      lastOrder: "2024-01-14",
      rating: 4.9,
      status: "VIP",
      joinDate: "2023-02-10"
    },
    {
      id: 4,
      name: "Phạm Thị D",
      email: "phamthid@email.com",
      phone: "0789456123",
      totalOrders: 8,
      totalSpent: 920000,
      lastOrder: "2024-01-10",
      rating: 4.4,
      status: "Mới",
      joinDate: "2023-12-01"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "VIP":
        return "bg-gradient-hero text-primary-foreground";
      case "Thường":
        return "bg-blue-100 text-blue-800";
      case "Mới":
        return "bg-green-100 text-green-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const filteredCustomers = customers.filter(customer =>
    customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    customer.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    customer.phone.includes(searchTerm)
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Quản lý khách hàng</h1>
        <p className="text-muted-foreground">Theo dõi thông tin và hoạt động khách hàng</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4 text-center border-2 hover:border-primary/20 transition-all">
          <div className="text-2xl font-bold text-primary">2,845</div>
          <div className="text-sm text-muted-foreground">Tổng khách hàng</div>
        </Card>
        <Card className="p-4 text-center border-2 hover:border-primary/20 transition-all">
          <div className="text-2xl font-bold text-warm-gold">156</div>
          <div className="text-sm text-muted-foreground">Khách VIP</div>
        </Card>
        <Card className="p-4 text-center border-2 hover:border-primary/20 transition-all">
          <div className="text-2xl font-bold text-green-600">89</div>
          <div className="text-sm text-muted-foreground">Khách mới (tháng)</div>
        </Card>
        <Card className="p-4 text-center border-2 hover:border-primary/20 transition-all">
          <div className="text-2xl font-bold text-blue-600">4.7</div>
          <div className="text-sm text-muted-foreground">Đánh giá TB</div>
        </Card>
      </div>

      {/* Search and Filters */}
      <div className="flex gap-4">
        <Input
          placeholder="Tìm kiếm khách hàng..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="max-w-md"
        />
        <Button variant="outline">Lọc theo trạng thái</Button>
        <Button variant="outline">Xuất danh sách</Button>
      </div>

      {/* Customers List */}
      <div className="space-y-4">
        {filteredCustomers.map((customer) => (
          <Card key={customer.id} className="border-2 hover:border-primary/20 transition-all duration-300 hover:shadow-warm">
            <CardContent className="p-6">
              <div className="grid md:grid-cols-4 gap-6">
                {/* Customer Info */}
                <div className="flex items-center gap-4">
                  <div className="bg-gradient-hero w-12 h-12 rounded-full flex items-center justify-center">
                    <User className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground">{customer.name}</h3>
                    <Badge className={getStatusColor(customer.status)}>
                      {customer.status}
                    </Badge>
                  </div>
                </div>

                {/* Contact Info */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Mail className="h-4 w-4" />
                    <span>{customer.email}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Phone className="h-4 w-4" />
                    <span>{customer.phone}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    <span>Từ {customer.joinDate}</span>
                  </div>
                </div>

                {/* Order Stats */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <ShoppingBag className="h-4 w-4 text-muted-foreground" />
                    <span className="font-semibold text-foreground">{customer.totalOrders}</span>
                    <span className="text-muted-foreground">đơn hàng</span>
                  </div>
                  <div className="text-sm">
                    <span className="text-muted-foreground">Tổng chi tiêu: </span>
                    <span className="font-semibold text-primary">
                      {customer.totalSpent.toLocaleString()}đ
                    </span>
                  </div>
                  <div className="flex items-center gap-1 text-sm">
                    <Star className="h-4 w-4 fill-warm-gold text-warm-gold" />
                    <span className="font-semibold">{customer.rating}</span>
                    <span className="text-muted-foreground">đánh giá</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col gap-2">
                  <Button size="sm" variant="outline" className="w-full">
                    Xem chi tiết
                  </Button>
                  <Button size="sm" variant="outline" className="w-full">
                    Lịch sử đơn hàng
                  </Button>
                  <Button size="sm" className="w-full bg-gradient-hero text-primary-foreground hover:opacity-90">
                    Gửi ưu đãi
                  </Button>
                </div>
              </div>

              {/* Last Order Info */}
              <div className="mt-4 pt-4 border-t border-border">
                <div className="text-sm text-muted-foreground">
                  Đơn hàng gần nhất: <span className="text-foreground font-medium">{customer.lastOrder}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default AdminCustomers;