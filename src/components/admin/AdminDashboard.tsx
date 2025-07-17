import { TrendingUp, DollarSign, Users, ShoppingBag } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const AdminDashboard = () => {
  const stats = [
    {
      title: "Doanh thu hôm nay",
      value: "45.2M VNĐ",
      change: "+12.5%",
      icon: DollarSign,
      trend: "up"
    },
    {
      title: "Đơn hàng mới",
      value: "156",
      change: "+8.2%",
      icon: ShoppingBag,
      trend: "up"
    },
    {
      title: "Khách hàng",
      value: "2,845",
      change: "+15.3%",
      icon: Users,
      trend: "up"
    },
    {
      title: "Đánh giá trung bình",
      value: "4.8/5",
      change: "+0.2",
      icon: TrendingUp,
      trend: "up"
    }
  ];

  const recentOrders = [
    { id: "#001", customer: "Nguyễn Văn A", items: "Phở Bò, Gỏi Cuốn", amount: "150.000đ", status: "Hoàn thành" },
    { id: "#002", customer: "Trần Thị B", items: "Bánh Mì, Cà Phê", amount: "75.000đ", status: "Đang chế biến" },
    { id: "#003", customer: "Lê Văn C", items: "Cơm Tấm, Chả Cá", amount: "120.000đ", status: "Chờ xử lý" },
    { id: "#004", customer: "Phạm Thị D", items: "Bún Bò Huế", amount: "85.000đ", status: "Hoàn thành" },
    { id: "#005", customer: "Hoàng Văn E", items: "Phở Gà, Spring Roll", amount: "130.000đ", status: "Đang giao" },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground">Tổng quan hoạt động nhà hàng</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Card key={index} className="border-2 hover:border-primary/20 transition-all duration-300 hover:shadow-warm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <div className="bg-gradient-hero w-10 h-10 rounded-lg flex items-center justify-center">
                <stat.icon className="h-5 w-5 text-primary-foreground" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{stat.value}</div>
              <p className="text-xs text-muted-foreground">
                <span className={`${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                  {stat.change}
                </span>{" "}
                so với hôm qua
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Orders */}
      <Card className="border-2">
        <CardHeader>
          <CardTitle>Đơn hàng gần đây</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left p-3 font-semibold text-muted-foreground">Mã đơn</th>
                  <th className="text-left p-3 font-semibold text-muted-foreground">Khách hàng</th>
                  <th className="text-left p-3 font-semibold text-muted-foreground">Món ăn</th>
                  <th className="text-left p-3 font-semibold text-muted-foreground">Tổng tiền</th>
                  <th className="text-left p-3 font-semibold text-muted-foreground">Trạng thái</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order) => (
                  <tr key={order.id} className="border-b border-border/50 hover:bg-muted/50 transition-colors">
                    <td className="p-3 font-medium text-primary">{order.id}</td>
                    <td className="p-3 text-foreground">{order.customer}</td>
                    <td className="p-3 text-muted-foreground">{order.items}</td>
                    <td className="p-3 font-semibold text-foreground">{order.amount}</td>
                    <td className="p-3">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        order.status === 'Hoàn thành' ? 'bg-green-100 text-green-800' :
                        order.status === 'Đang chế biến' ? 'bg-yellow-100 text-yellow-800' :
                        order.status === 'Đang giao' ? 'bg-blue-100 text-blue-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminDashboard;