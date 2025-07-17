import { TrendingUp, DollarSign, Users, ShoppingBag, Calendar, Download } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const AdminReports = () => {
  const monthlyStats = [
    { month: "T1", revenue: 125000000, orders: 1245, customers: 856 },
    { month: "T2", revenue: 135000000, orders: 1456, customers: 912 },
    { month: "T3", revenue: 142000000, orders: 1587, customers: 1023 },
    { month: "T4", revenue: 156000000, orders: 1698, customers: 1134 },
    { month: "T5", revenue: 168000000, orders: 1789, customers: 1245 },
    { month: "T6", revenue: 175000000, orders: 1834, customers: 1312 }
  ];

  const topDishes = [
    { name: "Phở Bò Tái", orders: 345, revenue: 29325000 },
    { name: "Bánh Mì Thịt Nướng", orders: 298, revenue: 13410000 },
    { name: "Gỏi Cuốn Tôm Thịt", orders: 267, revenue: 17355000 },
    { name: "Cơm Tấm Sườn", orders: 234, revenue: 21060000 },
    { name: "Bún Bò Huế", orders: 198, revenue: 16830000 }
  ];

  const peakHours = [
    { time: "11:00-12:00", orders: 45, percentage: 12 },
    { time: "12:00-13:00", orders: 78, percentage: 21 },
    { time: "17:00-18:00", orders: 62, percentage: 17 },
    { time: "18:00-19:00", orders: 89, percentage: 24 },
    { time: "19:00-20:00", orders: 56, percentage: 15 }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Báo cáo & Thống kê</h1>
          <p className="text-muted-foreground">Phân tích hiệu suất kinh doanh</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Calendar className="h-4 w-4 mr-2" />
            Chọn khoảng thời gian
          </Button>
          <Button className="bg-gradient-hero text-primary-foreground hover:opacity-90">
            <Download className="h-4 w-4 mr-2" />
            Xuất báo cáo
          </Button>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="border-2 hover:border-primary/20 transition-all duration-300 hover:shadow-warm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Doanh thu tháng</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">175M VNĐ</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+12.5%</span> so với tháng trước
            </p>
          </CardContent>
        </Card>

        <Card className="border-2 hover:border-primary/20 transition-all duration-300 hover:shadow-warm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tổng đơn hàng</CardTitle>
            <ShoppingBag className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,834</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+8.2%</span> so với tháng trước
            </p>
          </CardContent>
        </Card>

        <Card className="border-2 hover:border-primary/20 transition-all duration-300 hover:shadow-warm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Khách hàng mới</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,312</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+15.7%</span> so với tháng trước
            </p>
          </CardContent>
        </Card>

        <Card className="border-2 hover:border-primary/20 transition-all duration-300 hover:shadow-warm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Đơn giá trung bình</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">95,400đ</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+3.8%</span> so với tháng trước
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Monthly Revenue Chart */}
        <Card className="border-2">
          <CardHeader>
            <CardTitle>Doanh thu 6 tháng gần đây</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {monthlyStats.map((stat, index) => (
                <div key={stat.month} className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-8 text-sm font-medium">{stat.month}</div>
                    <div className="flex-1">
                      <div className="w-full bg-muted rounded-full h-2">
                        <div 
                          className="bg-gradient-hero h-2 rounded-full transition-all duration-500"
                          style={{ 
                            width: `${(stat.revenue / Math.max(...monthlyStats.map(s => s.revenue))) * 100}%`,
                            animationDelay: `${index * 0.1}s`
                          }}
                        ></div>
                      </div>
                    </div>
                  </div>
                  <div className="text-sm font-medium min-w-[80px] text-right">
                    {(stat.revenue / 1000000).toFixed(0)}M
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Top Dishes */}
        <Card className="border-2">
          <CardHeader>
            <CardTitle>Món ăn bán chạy</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topDishes.map((dish, index) => (
                <div key={dish.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-6 h-6 rounded-full bg-gradient-hero flex items-center justify-center text-primary-foreground text-xs font-bold">
                      {index + 1}
                    </div>
                    <div>
                      <div className="font-medium">{dish.name}</div>
                      <div className="text-sm text-muted-foreground">{dish.orders} đơn</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-medium">{(dish.revenue / 1000000).toFixed(1)}M</div>
                    <div className="text-sm text-muted-foreground">VNĐ</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Peak Hours */}
      <Card className="border-2">
        <CardHeader>
          <CardTitle>Giờ cao điểm</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-5 gap-4">
            {peakHours.map((hour, index) => (
              <div key={hour.time} className="text-center p-4 bg-muted/50 rounded-lg">
                <div className="text-lg font-bold text-foreground">{hour.orders}</div>
                <div className="text-sm text-muted-foreground mb-2">{hour.time}</div>
                <div className="w-full bg-background rounded-full h-2">
                  <div 
                    className="bg-gradient-hero h-2 rounded-full transition-all duration-500"
                    style={{ 
                      width: `${hour.percentage * 4}%`,
                      animationDelay: `${index * 0.1}s`
                    }}
                  ></div>
                </div>
                <div className="text-xs text-muted-foreground mt-1">{hour.percentage}%</div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Performance Summary */}
      <Card className="border-2">
        <CardHeader>
          <CardTitle>Tóm tắt hiệu suất</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">98.5%</div>
              <div className="text-sm text-muted-foreground">Tỷ lệ hài lòng khách hàng</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">12 phút</div>
              <div className="text-sm text-muted-foreground">Thời gian phục vụ trung bình</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">15.2%</div>
              <div className="text-sm text-muted-foreground">Tăng trưởng doanh thu</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminReports;