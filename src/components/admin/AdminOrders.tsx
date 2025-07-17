import { useState } from "react";
import { Eye, Edit, Check, X, Clock, Package } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

const AdminOrders = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const orders = [
    {
      id: "#001",
      customer: "Nguyễn Văn A",
      phone: "0123456789",
      items: ["Phở Bò Tái", "Gỏi Cuốn", "Nước ngọt"],
      total: 150000,
      status: "completed",
      time: "2024-01-15 14:30",
      table: "Bàn 5",
      notes: "Ít cay, không hành"
    },
    {
      id: "#002",
      customer: "Trần Thị B",
      phone: "0987654321",
      items: ["Bánh Mì Thịt Nướng", "Cà Phê Đen"],
      total: 75000,
      status: "preparing",
      time: "2024-01-15 15:45",
      table: "Mang về",
      notes: "Giao tại cổng trường"
    },
    {
      id: "#003",
      customer: "Lê Văn C",
      phone: "0369258147",
      items: ["Cơm Tấm", "Chả Cá", "Trà Đá"],
      total: 120000,
      status: "pending",
      time: "2024-01-15 16:20",
      table: "Bàn 12",
      notes: ""
    },
    {
      id: "#004",
      customer: "Phạm Thị D",
      phone: "0789456123",
      items: ["Bún Bò Huế"],
      total: 85000,
      status: "delivering",
      time: "2024-01-15 17:00",
      table: "Giao hàng",
      notes: "Địa chỉ: 123 Lê Lợi, Q1"
    }
  ];

  const getStatusInfo = (status: string) => {
    switch (status) {
      case "pending":
        return { label: "Chờ xử lý", color: "bg-yellow-100 text-yellow-800", icon: Clock };
      case "preparing":
        return { label: "Đang chế biến", color: "bg-blue-100 text-blue-800", icon: Package };
      case "delivering":
        return { label: "Đang giao", color: "bg-purple-100 text-purple-800", icon: Package };
      case "completed":
        return { label: "Hoàn thành", color: "bg-green-100 text-green-800", icon: Check };
      case "cancelled":
        return { label: "Đã hủy", color: "bg-red-100 text-red-800", icon: X };
      default:
        return { label: "Không xác định", color: "bg-gray-100 text-gray-800", icon: Clock };
    }
  };

  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Quản lý đơn hàng</h1>
        <p className="text-muted-foreground">Theo dõi và xử lý đơn hàng</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4 text-center border-2 hover:border-primary/20 transition-all">
          <div className="text-2xl font-bold text-yellow-600">12</div>
          <div className="text-sm text-muted-foreground">Chờ xử lý</div>
        </Card>
        <Card className="p-4 text-center border-2 hover:border-primary/20 transition-all">
          <div className="text-2xl font-bold text-blue-600">8</div>
          <div className="text-sm text-muted-foreground">Đang chế biến</div>
        </Card>
        <Card className="p-4 text-center border-2 hover:border-primary/20 transition-all">
          <div className="text-2xl font-bold text-purple-600">5</div>
          <div className="text-sm text-muted-foreground">Đang giao</div>
        </Card>
        <Card className="p-4 text-center border-2 hover:border-primary/20 transition-all">
          <div className="text-2xl font-bold text-green-600">45</div>
          <div className="text-sm text-muted-foreground">Hoàn thành</div>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex gap-4">
        <Input
          placeholder="Tìm kiếm đơn hàng..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="max-w-md"
        />
        <select 
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-3 py-2 border border-border rounded-lg bg-background"
        >
          <option value="all">Tất cả trạng thái</option>
          <option value="pending">Chờ xử lý</option>
          <option value="preparing">Đang chế biến</option>
          <option value="delivering">Đang giao</option>
          <option value="completed">Hoàn thành</option>
          <option value="cancelled">Đã hủy</option>
        </select>
      </div>

      {/* Orders List */}
      <div className="space-y-4">
        {filteredOrders.map((order) => {
          const statusInfo = getStatusInfo(order.status);
          return (
            <Card key={order.id} className="border-2 hover:border-primary/20 transition-all duration-300 hover:shadow-warm">
              <CardHeader className="pb-3">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-4">
                    <CardTitle className="text-lg">{order.id}</CardTitle>
                    <Badge className={statusInfo.color}>
                      <statusInfo.icon className="h-3 w-3 mr-1" />
                      {statusInfo.label}
                    </Badge>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-primary">
                      {order.total.toLocaleString()}đ
                    </div>
                    <div className="text-sm text-muted-foreground">{order.time}</div>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent>
                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Thông tin khách hàng</h4>
                    <p className="text-sm text-muted-foreground">{order.customer}</p>
                    <p className="text-sm text-muted-foreground">{order.phone}</p>
                    <p className="text-sm text-muted-foreground">{order.table}</p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Món ăn</h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      {order.items.map((item, index) => (
                        <li key={index}>• {item}</li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Ghi chú</h4>
                    <p className="text-sm text-muted-foreground">
                      {order.notes || "Không có ghi chú"}
                    </p>
                  </div>
                </div>
                
                <div className="flex gap-2 mt-4 pt-4 border-t border-border">
                  <Button size="sm" variant="outline">
                    <Eye className="h-4 w-4 mr-1" />
                    Chi tiết
                  </Button>
                  <Button size="sm" variant="outline">
                    <Edit className="h-4 w-4 mr-1" />
                    Sửa
                  </Button>
                  {order.status === "pending" && (
                    <Button size="sm" className="bg-gradient-hero text-primary-foreground hover:opacity-90">
                      <Check className="h-4 w-4 mr-1" />
                      Xác nhận
                    </Button>
                  )}
                  {order.status === "preparing" && (
                    <Button size="sm" className="bg-gradient-hero text-primary-foreground hover:opacity-90">
                      <Package className="h-4 w-4 mr-1" />
                      Hoàn thành
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default AdminOrders;