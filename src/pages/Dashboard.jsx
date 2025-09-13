import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Lightbulb, 
  Target, 
  FolderOpen, 
  CheckCircle, 
  TrendingUp,
  Calendar,
  Clock,
  Users,
  Plus,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, Button, LoadingSpinner, Tooltip } from '../components';

const Dashboard = () => {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState([]);

  useEffect(() => {
    // Simulate loading data
    const loadData = async () => {
      await new Promise(resolve => setTimeout(resolve, 1000));
      setStats([
        {
          title: 'الأفكار النشطة',
          value: '12',
          icon: Lightbulb,
          color: 'text-white',
          bgColor: 'from-yellow-400 via-orange-500 to-amber-500',
          link: '/ideas',
          change: '+2.5%',
          changeType: 'positive',
          description: 'الأفكار النشطة والجديدة'
        },
        {
          title: 'الأهداف الشهرية',
          value: '8/12',
          icon: Target,
          color: 'text-white',
          bgColor: 'from-green-500 via-emerald-500 to-teal-500',
          link: '/goals',
          change: '+12%',
          changeType: 'positive',
          description: 'الأهداف المحققة هذا الشهر'
        },
        {
          title: 'المشاريع الجارية',
          value: '5',
          icon: FolderOpen,
          color: 'text-white',
          bgColor: 'from-blue-500 via-sky-500 to-cyan-500',
          link: '/projects',
          change: '-1.2%',
          changeType: 'negative',
          description: 'المشاريع قيد التنفيذ'
        },
        {
          title: 'المشاريع المكتملة',
          value: '23',
          icon: CheckCircle,
          color: 'text-white',
          bgColor: 'from-purple-500 via-violet-500 to-indigo-500',
          link: '/completed',
          change: '+0.8%',
          changeType: 'positive',
          description: 'إجمالي المشاريع المكتملة'
        }
      ]);
      setLoading(false);
    };

    loadData();
  }, []);

  const recentActivities = [
    {
      id: 1,
      title: 'تم إضافة فكرة جديدة: تطبيق إدارة المهام',
      time: 'منذ ساعتين',
      icon: Lightbulb,
      color: 'text-accent-600'
    },
    {
      id: 2,
      title: 'تم إكمال مشروع: موقع الشركة الجديد',
      time: 'منذ 4 ساعات',
      icon: CheckCircle,
      color: 'text-secondary-600'
    },
    {
      id: 3,
      title: 'تحديث هدف شهري: تعلم React Native',
      time: 'أمس',
      icon: Target,
      color: 'text-primary-600'
    },
    {
      id: 4,
      title: 'بدء مشروع جديد: تطبيق التجارة الإلكترونية',
      time: 'منذ يومين',
      icon: FolderOpen,
      color: 'text-purple-600'
    }
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="text-center">
          <LoadingSpinner size="lg" className="mx-auto mb-4" />
          <p className="text-neutral-500">جاري تحميل لوحة التحكم...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-600 rounded-xl p-8 text-white flex flex-col sm:flex-row sm:items-center sm:justify-between shadow-lg">
        <div>
          <h1 className="text-3xl font-bold mb-3 bg-gradient-to-r from-white to-pink-100 bg-clip-text text-transparent">مرحباً بك، أحمد!</h1>
          <p className="text-pink-100 text-lg">
            إليك نظرة سريعة على أنشطتك ومشاريعك الحالية
          </p>
        </div>
        <div className="mt-6 sm:mt-0">
          <Button variant="outline" className="flex items-center cursor-pointer space-x-2 bg-white/20 backdrop-blur-sm text-white hover:bg-white/30 border-white/30 transition-all duration-300">
            <Plus className="h-5 w-5" />
            <span className="font-semibold">مشروع جديد</span>
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          const ChangeIcon = stat.changeType === 'positive' ? ArrowUpRight : ArrowDownRight;
          return (
            <Tooltip key={index} content={stat.description} position="top">
              <Link to={stat.link} className="block">
                <Card className="hover:shadow-xl p-0 hover:scale-100 transition-all duration-300 cursor-pointer border-0 bg-gradient-to-br from-white to-neutral-50">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-neutral-700">
                          {stat.title}
                        </p>
                        <p className="text-3xl font-bold text-neutral-900 mt-2">
                          {stat.value}
                        </p>
                      </div>
                      <div className={`p-4 rounded-xl bg-gradient-to-br ${stat.bgColor} shadow-lg hover:shadow-xl transition-all duration-300`}>
                        <Icon className={`h-7 w-7 ${stat.color}`} />
                      </div>
                    </div>
                    <div className="mt-5 flex items-center">
                      <div className={`flex items-center text-sm font-bold px-2 py-1 rounded-full ${
                        stat.changeType === 'positive' 
                          ? 'text-secondary-700 bg-secondary-100' 
                          : 'text-red-700 bg-red-100'
                      }`}>
                        <ChangeIcon className="h-4 w-4 mr-1" />
                        {stat.change}
                      </div>
                      <span className="text-sm text-neutral-600 ml-3 font-medium">من الشهر الماضي</span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </Tooltip>
          );
        })}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2">
          {/* Recent Activities */}
          <Card className="bg-gradient-to-br from-white to-indigo-50 border-indigo-100">
            <CardHeader className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-lg">
              <CardTitle className="flex items-center">
                <Clock className="h-6 w-6 ml-2 mr-2" />
                الأنشطة الأخيرة
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4 pt-2">
                {recentActivities.map((activity) => {
                  const Icon = activity.icon;
                  return (
                    <div key={activity.id} className="flex items-start space-x-3 p-4 bg-white rounded-xl hover:bg-gradient-to-r hover:from-white hover:to-indigo-50 transition-all duration-300 cursor-pointer shadow-sm hover:shadow-md border border-indigo-100">
                      <div className={`p-3 rounded-xl bg-gradient-to-br from-white to-indigo-50 shadow-sm`}>
                        <Icon className={`h-5 w-5 ${activity.color}`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-neutral-900">
                          {activity.title}
                        </p>
                        <p className="text-sm text-indigo-600 font-medium">
                          {activity.time}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card className="bg-gradient-to-br from-pink-50 via-purple-50 to-indigo-50 border-pink-200 shadow-lg hover:shadow-xl transition-all duration-300">
          <CardHeader className="bg-gradient-to-r from-pink-500 to-red-500 text-white rounded-lg mb-2">
            <CardTitle className="flex items-center">
              <TrendingUp className="h-6 w-6 ml-2 mr-2" />
              إجراءات سريعة
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6 pt-0">
            <div className="space-y-4">
              <Link
                to="/ideas"
                className="w-full text-right p-4 bg-gradient-to-r from-yellow-100 via-orange-100 to-amber-100 hover:from-yellow-200 hover:via-orange-200 hover:to-amber-200 rounded-xl transition-all duration-300 group flex items-center space-x-3 shadow-lg hover:shadow-xl border border-amber-300 hover:scale-100 transform"
              >
                <div className="p-3 bg-gradient-to-br from-yellow-400 via-orange-500 to-amber-500 rounded-xl group-hover:from-yellow-500 group-hover:via-orange-600 group-hover:to-amber-600 transition-all duration-300 shadow-lg group-hover:shadow-xl">
                  <Lightbulb className="h-5 w-5 text-white" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-bold text-amber-800">إضافة فكرة</p>
                  <p className="text-sm text-amber-700 font-medium">أضف فكرة جديدة لمشروع</p>
                </div>
              </Link>
              <Link
                to="/projects"
                className="w-full text-right p-4 bg-gradient-to-r from-blue-100 via-sky-100 to-cyan-100 hover:from-blue-200 hover:via-sky-200 hover:to-cyan-200 rounded-xl transition-all duration-300 group flex items-center space-x-3 shadow-lg hover:shadow-xl border border-sky-300 hover:scale-100 transform"
              >
                <div className="p-3 bg-gradient-to-br from-blue-500 via-sky-500 to-cyan-500 rounded-xl group-hover:from-blue-600 group-hover:via-sky-600 group-hover:to-cyan-600 transition-all duration-300 shadow-lg group-hover:shadow-xl">
                  <FolderOpen className="h-5 w-5 text-white" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-bold text-sky-800">مشروع جديد</p>
                  <p className="text-sm text-sky-700 font-medium">ابدأ مشروعاً جديداً من الصفر</p>
                </div>
              </Link>
              <Link
                to="/goals"
                className="w-full text-right p-4 bg-gradient-to-r from-green-100 via-emerald-100 to-teal-100 hover:from-green-200 hover:via-emerald-200 hover:to-teal-200 rounded-xl transition-all duration-300 group flex items-center space-x-3 shadow-lg hover:shadow-xl border border-emerald-300 hover:scale-100 transform"
              >
                <div className="p-3 bg-gradient-to-br from-green-500 via-emerald-500 to-teal-500 rounded-xl group-hover:from-green-600 group-hover:via-emerald-600 group-hover:to-teal-600 transition-all duration-300 shadow-lg group-hover:shadow-xl">
                  <Target className="h-5 w-5 text-white" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-bold text-emerald-800">تحديث الأهداف</p>
                  <p className="text-sm text-emerald-700 font-medium">راجع وحدث أهدافك الشهرية</p>
                </div>
              </Link>
              <Link
                to="/secrets"
                className="w-full text-right p-4 bg-gradient-to-r from-purple-50 to-purple-100 hover:from-purple-100 hover:to-purple-200 rounded-xl transition-all duration-300 group flex items-center space-x-3 shadow-sm hover:shadow-md border border-purple-200"
              >
                <div className="p-3 bg-gradient-to-br from-purple-400 to-purple-500 rounded-xl group-hover:from-purple-500 group-hover:to-purple-600 transition-all duration-300 shadow-lg">
                  <Users className="h-5 w-5 text-white" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-bold text-purple-800">إدارة الحسابات</p>
                  <p className="text-sm text-purple-600 font-medium">إدارة حسابات المنصات</p>
                </div>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;