import React, { useState, useEffect } from 'react';
import { Plus, Lock, Eye, EyeOff, Copy, Edit, Trash2, Shield, Globe, Mail, Search, AlertTriangle, CheckCircle, Key, Server, Palette, Code, Briefcase, Users, CreditCard, Database, Cloud } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, Button, LoadingSpinner, Tooltip, Modal, Form, Input, Select, SubmitButton } from '../components';
import { secretWords } from '../data/mockData';

const SecretWords = () => {
  const [secrets, setSecrets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [visibleSecrets, setVisibleSecrets] = useState(new Set());
  const [searchTerm, setSearchTerm] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [masterPassword, setMasterPassword] = useState('');
  const [showNewSecretModal, setShowNewSecretModal] = useState(false);
  const [editingSecret, setEditingSecret] = useState(null);
  const [filterCategory, setFilterCategory] = useState('all');

  useEffect(() => {
    // Simulate loading
    setTimeout(() => {
      setSecrets(secretWords);
      setLoading(false);
    }, 1000);
  }, []);

  const filteredSecrets = secrets.filter(secret => {
    if (!secret || !secret.site || !secret.username) return false;
    const matchesSearch = secret.site.toLowerCase().includes(searchTerm.toLowerCase()) ||
      secret.username.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'all' || secret.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const toggleSecretVisibility = (id) => {
    const newVisible = new Set(visibleSecrets);
    if (newVisible.has(id)) {
      newVisible.delete(id);
    } else {
      newVisible.add(id);
    }
    setVisibleSecrets(newVisible);
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    // In a real app, you'd show a toast notification here
  };

  const handleAuthentication = (e) => {
    e.preventDefault();
    // In a real app, this would verify against a secure hash
    if (masterPassword === 'demo123') {
      setIsAuthenticated(true);
    } else {
      alert('Incorrect password');
    }
  };

  const handleNewSecret = (formData) => {
    const newSecret = {
      id: Date.now(),
      ...formData,
      createdAt: new Date().toISOString(),
      lastModified: new Date().toISOString()
    };
    setSecrets([...secrets, newSecret]);
    setShowNewSecretModal(false);
  };

  const handleEditSecret = (formData) => {
    setSecrets(secrets.map(secret => 
      secret.id === editingSecret.id 
        ? { ...secret, ...formData, lastModified: new Date().toISOString() }
        : secret
    ));
    setEditingSecret(null);
  };

  const handleDeleteSecret = (id) => {
    if (window.confirm('Are you sure you want to delete this secret?')) {
      setSecrets(secrets.filter(secret => secret.id !== id));
    }
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  const getIconForSite = (siteName, category) => {
    if (!siteName) return Globe;
    const lowerSite = siteName.toLowerCase();
    const lowerCategory = category?.toLowerCase() || '';
    
    if (lowerSite.includes('gmail') || lowerSite.includes('email') || lowerCategory.includes('بريد')) {
      return Mail;
    }
    if (lowerSite.includes('github') || lowerSite.includes('gitlab') || lowerCategory.includes('تطوير')) {
      return Code;
    }
    if (lowerSite.includes('aws') || lowerSite.includes('azure') || lowerSite.includes('cloud') || lowerCategory.includes('سحابية')) {
      return Cloud;
    }
    if (lowerSite.includes('server') || lowerSite.includes('digital') || lowerCategory.includes('استضافة')) {
      return Server;
    }
    if (lowerSite.includes('figma') || lowerSite.includes('adobe') || lowerCategory.includes('تصميم')) {
      return Palette;
    }
    if (lowerSite.includes('freelancer') || lowerSite.includes('upwork') || lowerCategory.includes('عمل حر')) {
      return Briefcase;
    }
    if (lowerSite.includes('linkedin') || lowerSite.includes('facebook') || lowerCategory.includes('اجتماعية')) {
      return Users;
    }
    if (lowerSite.includes('bank') || lowerSite.includes('paypal') || lowerCategory.includes('مصرفية')) {
      return CreditCard;
    }
    if (lowerSite.includes('database') || lowerSite.includes('mysql') || lowerCategory.includes('قاعدة بيانات')) {
      return Database;
    }
    return Globe;
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <Card className="w-full max-w-md shadow-2xl border-0 bg-white/10 backdrop-blur-lg">
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 h-16 w-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center shadow-lg">
              <Shield className="h-8 w-8 text-white" />
            </div>
            <CardTitle className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              مدير كلمات المرور
            </CardTitle>
            <p className="text-black-300 mt-2">
              أدخل كلمة المرور الرئيسية للوصول إلى حساباتك المحفوظة
            </p>
          </CardHeader>
          
          <CardContent>
            <form onSubmit={handleAuthentication} className="space-y-4">
              <div>
                <label htmlFor="masterPassword" className="block text-sm font-medium text-gray mb-2">
                  Master Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-purple-400" />
                  <input
                    id="masterPassword"
                    type="password"
                    value={masterPassword}
                    onChange={(e) => setMasterPassword(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-purple-300/30 rounded-md bg-white/20 backdrop-blur-sm text-black placeholder-gray-300 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    placeholder="أدخل كلمة المرور الرئيسية"
                    required
                  />
                </div>
              </div>
              
              <Button 
                type="submit" 
                className="w-full bg-gradient-to-r p-0 from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold rounded-md shadow-lg transition-all duration-200 transform hover:scale-100"
                disabled={!masterPassword}
              >
                فتح الخزنة
              </Button>
            </form>
            
            <div className="mt-6 text-center">
              <p className="text-xs text-gray-800">
                للتجربة: استخدم كلمة المرور "demo123"
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  const SecretCard = ({ secret }) => {
    const isVisible = visibleSecrets.has(secret.id);
    const Icon = getIconForSite(secret.site, secret.category);
    
    const getCategoryColor = (category) => {
      const lowerCategory = category?.toLowerCase() || '';
      if (lowerCategory.includes('بريد') || lowerCategory.includes('email')) return 'from-blue-500 to-cyan-500';
      if (lowerCategory.includes('تطوير')) return 'from-green-500 to-emerald-500';
      if (lowerCategory.includes('سحابية')) return 'from-sky-500 to-blue-500';
      if (lowerCategory.includes('استضافة')) return 'from-orange-500 to-red-500';
      if (lowerCategory.includes('تصميم')) return 'from-pink-500 to-purple-500';
      if (lowerCategory.includes('عمل حر')) return 'from-yellow-500 to-orange-500';
      if (lowerCategory.includes('اجتماعية')) return 'from-indigo-500 to-purple-500';
      if (lowerCategory.includes('مصرفية')) return 'from-emerald-500 to-teal-500';
      return 'from-gray-500 to-slate-500';
    };
    
    return (
      <Card className="hover:shadow-xl transition-all duration-300 border-0 bg-gradient-to-br from-white to-gray-50 hover:scale-100 transform">
        <CardContent className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center">
              <div className={`p-3 bg-gradient-to-r ${getCategoryColor(secret.category)} rounded-xl mr-3 shadow-lg`}>
                <Icon className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">{secret.siteName}</h3>
                <p className={`text-sm font-medium bg-gradient-to-r ${getCategoryColor(secret.category)} bg-clip-text text-transparent`}>{secret.category}</p>
              </div>
            </div>
            <div className="flex items-center space-x-1">
              <Tooltip content="تعديل الحساب">
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => setEditingSecret(secret)}
                  className="text-blue-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                >
                  <Edit className="h-4 w-4" />
                </Button>
              </Tooltip>
              <Tooltip content="حذف الحساب">
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => handleDeleteSecret(secret.id)}
                  className="text-red-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </Tooltip>
            </div>
          </div>
          
          <div className="space-y-4">
            {/* Username/Email */}
            <div className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl border border-blue-100">
              <div>
                <label className="text-xs font-bold text-blue-600 uppercase tracking-wide">
                  اسم المستخدم / البريد الإلكتروني
                </label>
                <p className="text-sm font-semibold text-gray-800 mt-1">{secret.username}</p>
              </div>
              <Tooltip content="نسخ اسم المستخدم">
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => copyToClipboard(secret.username)}
                  className="text-blue-500 hover:text-blue-600 hover:bg-blue-100 rounded-lg transition-all"
                >
                  <Copy className="h-4 w-4" />
                </Button>
              </Tooltip>
            </div>
            
            {/* Secret Word */}
            <div className="flex items-center justify-between p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl border border-purple-200">
              <div className="flex-1">
                <label className="text-xs font-bold text-purple-600 uppercase tracking-wide">
                  كلمة المرور
                </label>
                <div className="flex items-center mt-1">
                  <p className="text-sm font-mono text-gray-800 mr-2 bg-white/50 px-2 py-1 rounded">
                    {isVisible ? secret.secretWord : '••••••••••••'}
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-1">
                <Tooltip content={isVisible ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"}>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => toggleSecretVisibility(secret.id)}
                    className="text-purple-500 hover:text-purple-600 hover:bg-purple-100 rounded-lg transition-all"
                  >
                    {isVisible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </Button>
                </Tooltip>
                <Tooltip content="نسخ كلمة المرور">
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => copyToClipboard(secret.secretWord)}
                    className="text-purple-500 hover:text-purple-600 hover:bg-purple-100 rounded-lg transition-all"
                  >
                    <Copy className="h-4 w-4" />
                  </Button>
                </Tooltip>
              </div>
            </div>
            
            {/* Additional Info */}
            {secret.notes && (
              <div className="p-4 bg-gradient-to-r from-amber-50 to-yellow-50 rounded-xl border border-amber-200">
                <label className="text-xs font-bold text-amber-600 uppercase tracking-wide">
                  ملاحظات
                </label>
                <p className="text-sm text-gray-700 mt-1 font-medium">{secret.notes}</p>
              </div>
            )}
            
            <div className="flex justify-between items-center text-xs pt-3 border-t border-gray-200">
              <span className="text-gray-500 font-medium">آخر تحديث: {secret.lastUpdated}</span>
              <span className={`px-3 py-1 rounded-full font-bold text-xs ${
                secret.strength === 'strong' ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white' :
                secret.strength === 'medium' ? 'bg-gradient-to-r from-yellow-500 to-orange-500 text-white' :
                'bg-gradient-to-r from-red-500 to-pink-500 text-white'
              }`}>
                {secret.strength === 'strong' ? 'قوية' :
                 secret.strength === 'medium' ? 'متوسطة' : 'ضعيفة'}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-600 rounded-2xl p-6 text-white shadow-xl">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold flex items-center">
              <Shield className="h-8 w-8 text-yellow-300 mr-3" />
              مدير كلمات المرور
            </h1>
            <p className="text-purple-100 mt-2 text-lg">إدارة آمنة لكلمات المرور والحسابات عبر جميع المنصات</p>
          </div>
          <div className="flex items-center space-x-3">
            <Tooltip content="قفل الخزنة">
              <Button 
                variant="secondary" 
                onClick={() => setIsAuthenticated(false)}
                className="bg-white/20 flex items-center hover:bg-white/30 text-white border-white/30 backdrop-blur-sm"
              >
                <Lock className="h-4 w-4 mr-2" />
                قفل الخزنة
              </Button>
            </Tooltip>
            <Tooltip content="إضافة حساب جديد">
              <Button 
                onClick={() => setShowNewSecretModal(true)}
                className="bg-gradient-to-r flex items-center from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white font-semibold shadow-lg transform hover:scale-100 transition-all"
              >
                <Plus className="h-4 w-4 mr-2" />
                إضافة حساب جديد
              </Button>
            </Tooltip>
          </div>
        </div>
      </div>

      {/* Security Warning */}
      <Card className="border-0 bg-gradient-to-r from-amber-50 to-orange-50 shadow-lg">
        <CardContent className="p-5">
          <div className="flex items-center">
            <div className="p-2 bg-gradient-to-r from-amber-500 to-orange-500 rounded-lg mr-3">
              <AlertTriangle className="h-5 w-5 text-white" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-amber-800">
                تذكير أمني مهم
              </h3>
              <p className="text-sm text-amber-700 mt-1 font-medium">
                تأكد من استخدام كلمات مرور قوية وفريدة لكل حساب. لا تشارك هذه المعلومات مع أي شخص.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Search and Filter */}
      <Card className="border-0 bg-gradient-to-r from-blue-50 to-cyan-50 shadow-lg">
        <CardContent className="p-5">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-blue-500" />
              <input
                type="text"
                placeholder="البحث في الحسابات..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border-2 border-blue-200 rounded-xl bg-white text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all font-medium"
              />
            </div>
            <Tooltip content="تصفية حسب الفئة">
              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className="px-4 py-3 border-2 border-blue-200 rounded-xl bg-white text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-medium min-w-[200px]"
              >
                <option value="all">جميع الفئات</option>
                <option value="بريد إلكتروني">بريد إلكتروني</option>
                <option value="تطوير">تطوير</option>
                <option value="خدمات سحابية">خدمات سحابية</option>
                <option value="استضافة">استضافة</option>
                <option value="تصميم">تصميم</option>
                <option value="عمل حر">عمل حر</option>
                <option value="شبكات اجتماعية">شبكات اجتماعية</option>
                <option value="مصرفية">مصرفية</option>
              </select>
            </Tooltip>
          </div>
        </CardContent>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="bg-gradient-to-br from-blue-500 to-cyan-500 text-white shadow-xl hover:shadow-2xl transition-all transform hover:scale-100">
          <CardContent className="p-0">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-3xl font-bold">{secrets.length}</div>
                <div className="text-blue-100 font-medium">إجمالي الحسابات</div>
              </div>
              <Key className="h-8 w-8 text-blue-200" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-br from-green-500 to-emerald-500 text-white shadow-xl hover:shadow-2xl transition-all transform hover:scale-100">
          <CardContent className="p-0">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-3xl font-bold">
                  {secrets.filter(s => s.strength === 'strong').length}
                </div>
                <div className="text-green-100 font-medium">كلمات مرور قوية</div>
              </div>
              <CheckCircle className="h-8 w-8 text-green-200" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-br from-yellow-500 to-orange-500 text-white shadow-xl hover:shadow-2xl transition-all transform hover:scale-100">
          <CardContent className="p-0">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-3xl font-bold">
                  {secrets.filter(s => s.strength === 'medium').length}
                </div>
                <div className="text-yellow-100 font-medium">كلمات مرور متوسطة</div>
              </div>
              <AlertTriangle className="h-8 w-8 text-yellow-200" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-br from-red-500 to-pink-500 text-white shadow-xl hover:shadow-2xl transition-all transform hover:scale-100">
          <CardContent className="p-0">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-3xl font-bold">
                  {secrets.filter(s => s.strength === 'weak').length}
                </div>
                <div className="text-red-100 font-medium">كلمات مرور ضعيفة</div>
              </div>
              <Lock className="h-8 w-8 text-red-200" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Secrets Grid */}
      {filteredSecrets.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredSecrets.map((secret) => (
            <SecretCard key={secret.id} secret={secret} />
          ))}
        </div>
      ) : (
        <Card className="text-center py-16 bg-gradient-to-br from-gray-50 to-blue-50 border-0 shadow-xl">
          <CardContent>
            <div className="p-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full w-20 h-20 mx-auto mb-6 flex items-center justify-center">
              <Shield className="h-10 w-10 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-3">
              لا توجد حسابات
            </h3>
            <p className="text-gray-600 mb-8 text-lg max-w-md mx-auto">
              {searchTerm || filterCategory !== 'all' 
                ? 'جرب تعديل معايير البحث أو التصفية.'
                : 'ابدأ بإضافة أول حساب لك للحفاظ على أمان كلمات المرور.'}
            </p>
            {(!searchTerm && filterCategory === 'all') && (
              <Button 
                onClick={() => setShowNewSecretModal(true)}
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold px-8 py-3 text-lg shadow-lg transform hover:scale-100 transition-all"
              >
                <Plus className="h-5 w-5 mr-2" />
                أضف أول حساب لك
              </Button>
            )}
          </CardContent>
        </Card>
      )}

      {/* New Secret Modal */}
      <Modal
        isOpen={showNewSecretModal}
        onClose={() => setShowNewSecretModal(false)}
        title="إضافة حساب جديد"
      >
        <Form onSubmit={handleNewSecret}>
          <Input
            name="siteName"
            label="اسم الموقع/الخدمة"
            placeholder="مثال: GitHub, Gmail, Facebook"
            required
          />
          <Input
            name="username"
            label="اسم المستخدم/البريد الإلكتروني"
            placeholder="اسم المستخدم أو البريد الإلكتروني"
            required
          />
          <Input
            name="secretWord"
            label="كلمة المرور"
            type="password"
            placeholder="كلمة مرور قوية"
            required
          />
          <div className="grid grid-cols-2 gap-4">
            <Select
              name="category"
              label="الفئة"
              options={[
                { value: 'بريد إلكتروني', label: 'بريد إلكتروني' },
                { value: 'تطوير', label: 'تطوير' },
                { value: 'خدمات سحابية', label: 'خدمات سحابية' },
                { value: 'استضافة', label: 'استضافة' },
                { value: 'تصميم', label: 'تصميم' },
                { value: 'عمل حر', label: 'عمل حر' },
                { value: 'شبكات اجتماعية', label: 'شبكات اجتماعية' },
                { value: 'مصرفية', label: 'مصرفية' },
                { value: 'أخرى', label: 'أخرى' }
              ]}
              required
            />
            <Select
              name="strength"
              label="قوة كلمة المرور"
              options={[
                { value: 'weak', label: 'ضعيفة' },
                { value: 'medium', label: 'متوسطة' },
                { value: 'strong', label: 'قوية' }
              ]}
              required
            />
          </div>
          <Input
            name="notes"
            label="ملاحظات (اختياري)"
            placeholder="أي ملاحظات إضافية..."
          />
          <SubmitButton className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold shadow-lg transform hover:scale-100 transition-all">إضافة الحساب</SubmitButton>
        </Form>
      </Modal>

      {/* Edit Secret Modal */}
      <Modal
        isOpen={!!editingSecret}
        onClose={() => setEditingSecret(null)}
        title="تعديل الحساب"
      >
        {editingSecret && (
          <Form onSubmit={handleEditSecret} defaultValues={editingSecret}>
            <Input
              name="siteName"
              label="اسم الموقع/الخدمة"
              placeholder="اسم الموقع أو الخدمة"
              required
            />
            <Input
              name="username"
              label="اسم المستخدم/البريد الإلكتروني"
              placeholder="اسم المستخدم أو البريد الإلكتروني"
              required
            />
            <Input
              name="secretWord"
              label="كلمة المرور"
              type="password"
              placeholder="كلمة المرور"
              required
            />
            <div className="grid grid-cols-2 gap-4">
              <Select
                name="category"
                label="الفئة"
                options={[
                  { value: 'بريد إلكتروني', label: 'بريد إلكتروني' },
                  { value: 'تطوير', label: 'تطوير' },
                  { value: 'خدمات سحابية', label: 'خدمات سحابية' },
                  { value: 'استضافة', label: 'استضافة' },
                  { value: 'تصميم', label: 'تصميم' },
                  { value: 'عمل حر', label: 'عمل حر' },
                  { value: 'شبكات اجتماعية', label: 'شبكات اجتماعية' },
                  { value: 'مصرفية', label: 'مصرفية' },
                  { value: 'أخرى', label: 'أخرى' }
                ]}
                required
              />
              <Select
                name="strength"
                label="قوة كلمة المرور"
                options={[
                  { value: 'weak', label: 'ضعيفة' },
                  { value: 'medium', label: 'متوسطة' },
                  { value: 'strong', label: 'قوية' }
                ]}
                required
              />
            </div>
            <Input
              name="notes"
              label="ملاحظات (اختياري)"
              placeholder="ملاحظات إضافية"
            />
            <SubmitButton className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-semibold shadow-lg transform hover:scale-100 transition-all">حفظ التغييرات</SubmitButton>
          </Form>
        )}
      </Modal>
    </div>
  );
};

export default SecretWords;