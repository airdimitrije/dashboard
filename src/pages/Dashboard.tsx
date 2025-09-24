import React, { useEffect, useState } from "react"
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, PieChart, Pie, Cell, Legend
} from "recharts"
import { Menu, X, Filter, ChevronLeft, ChevronRight, TrendingUp, Package, DollarSign, ShoppingCart, BarChart3, Activity } from "lucide-react"

interface Product {
  id: number
  name: string
  price: string
  category: number
  category_name?: string
}

interface Category {
  id: number
  name: string
}

interface OrdersByMonth {
  month: string
  order_count: number
}

interface Inventory {
  id: number
  product: number
  quantity_in: number
  quantity_out: number
  status: string
}

export default function Dashboard() {
  const [products, setProducts] = useState<Product[]>([
    { id: 1, name: "Premium Laptop", price: "1299.99", category: 1, category_name: "Elektronika" },
    { id: 2, name: "Gaming Miš", price: "89.99", category: 1, category_name: "Elektronika" },
    { id: 3, name: "Ergonomska stolica", price: "449.99", category: 2, category_name: "Namještaj" },
    { id: 4, name: "LED Monitor", price: "299.99", category: 1, category_name: "Elektronika" },
    { id: 5, name: "Kancelarijski sto", price: "199.99", category: 2, category_name: "Namještaj" }
  ])
  const [categories, setCategories] = useState<Category[]>([
    { id: 1, name: "Elektronika" },
    { id: 2, name: "Namještaj" },
    { id: 3, name: "Oprema" }
  ])
  const [inventory, setInventory] = useState<Inventory[]>([
    { id: 1, product: 1, quantity_in: 50, quantity_out: 15, status: 'active' },
    { id: 2, product: 2, quantity_in: 30, quantity_out: 5, status: 'active' },
    { id: 3, product: 3, quantity_in: 20, quantity_out: 18, status: 'low_stock' },
    { id: 4, product: 4, quantity_in: 25, quantity_out: 8, status: 'active' },
    { id: 5, product: 5, quantity_in: 15, quantity_out: 12, status: 'active' }
  ])
  const [ordersData, setOrdersData] = useState([
    { month: "Jan 2025", orders: 45 },
    { month: "Feb 2025", orders: 52 },
    { month: "Mar 2025", orders: 38 },
    { month: "Apr 2025", orders: 61 },
    { month: "May 2025", orders: 55 },
    { month: "Jun 2025", orders: 67 }
  ])
  const [totalOrders, setTotalOrders] = useState<number>(318)
  const [currentPage, setCurrentPage] = useState(1)
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [showFilters, setShowFilters] = useState(false)
  const productsPerPage = 5 // Reduced for mobile

  // Filtriraj proizvode po kategoriji
  const filteredProducts = selectedCategory 
    ? products.filter(p => p.category === selectedCategory)
    : products

  // Paginacija
  const indexOfLastProduct = currentPage * productsPerPage
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage
  const currentProducts = filteredProducts.slice(indexOfFirstProduct, indexOfLastProduct)
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage)

  // Reset stranice kada se promeni filter
  useEffect(() => {
    setCurrentPage(1)
  }, [selectedCategory])

  // Funkcija za dobijanje stanja inventara
  const getInventoryStatus = (productId: number) => {
    const inv = inventory.find(i => i.product === productId)
    if (!inv) return { quantity: 0, status: 'N/A' }
    
    const quantity = inv.quantity_in - inv.quantity_out
    return { quantity, status: inv.status }
  }

  // Data za kategorije (pie chart)
  const categoryData = categories.map(cat => ({
    category: cat.name,
    count: products.filter(p => p.category === cat.id).length
  })).filter(item => item.count > 0)

  const COLORS = ["#EAB308", "#F59E0B", "#FBBF24", "#FCD34D"]

  const StatCard = ({ icon: Icon, title, value, change, gradient }: any) => (
    <div className={`rounded-2xl bg-gradient-to-br ${gradient} border border-yellow-500/20 shadow-xl p-4 sm:p-6 lg:p-8 hover:scale-105 transition-all duration-300 hover:shadow-2xl`}>
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-xs sm:text-sm text-gray-500 uppercase tracking-widest mb-1 sm:mb-2 font-medium">{title}</p>
          <p className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent leading-tight">
            {value}
          </p>
          <div className="mt-2 sm:mt-4 flex items-center text-xs sm:text-sm">
            <TrendingUp className="w-3 h-3 sm:w-4 sm:h-4 text-green-400 mr-1" />
            <span className="text-green-400 font-semibold">{change}</span>
            <span className="text-gray-500 ml-2 hidden sm:inline">vs prošli mjesec</span>
          </div>
        </div>
        <div className="w-12 h-12 sm:w-16 sm:h-16 lg:w-20 lg:h-20 rounded-xl sm:rounded-2xl bg-gradient-to-br from-yellow-500/20 to-yellow-600/10 flex items-center justify-center border border-yellow-500/20 ml-2 sm:ml-4">
          <Icon className="w-6 h-6 sm:w-8 sm:h-8 lg:w-10 lg:h-10 text-yellow-500" />
        </div>
      </div>
    </div>
  )

  const ChartCard = ({ icon: Icon, title, children, className = "" }: any) => (
    <div className={`rounded-xl lg:rounded-2xl bg-gradient-to-br from-gray-900 to-black border border-yellow-500/20 shadow-xl p-4 sm:p-6 ${className}`}>
      <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
        <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-yellow-500/10 flex items-center justify-center">
          <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-500" />
        </div>
        <h3 className="text-base sm:text-lg lg:text-xl font-semibold text-yellow-500">{title}</h3>
      </div>
      {children}
    </div>
  )

  return (
    <div className="min-h-screen w-full bg-black">
      {/* Mobile Header */}
      <div className="sticky top-0 z-50 bg-black/95 backdrop-blur-md border-b border-yellow-500/20 lg:hidden">
        <div className="flex items-center justify-between p-4">
          <h1 className="text-xl font-bold bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">
            Dashboard
          </h1>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg bg-yellow-500/10 text-yellow-500"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <div className="p-4 sm:p-6 lg:p-8">
        <div className="max-w-7xl mx-auto space-y-6 lg:space-y-8">
          
          {/* Desktop Header */}
          <div className="text-center mb-8 lg:mb-12 hidden lg:block">
            <h1 className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 bg-clip-text text-transparent mb-3">
              ✨ Executive Dashboard
            </h1>
            <p className="text-gray-400 text-lg">Pregled performansi u realnom vremenu</p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
            <StatCard
              icon={Package}
              title="Proizvodi"
              value={products.length}
              change="↗ 12%"
              gradient="from-gray-900 to-black"
            />
            <StatCard
              icon={DollarSign}
              title="Ukupna vrijednost"
              value={`${products.reduce((sum, p) => sum + parseFloat(p.price), 0).toFixed(0)}€`}
              change="↗ 8%"
              gradient="from-gray-900 to-black"
            />
            <StatCard
              icon={ShoppingCart}
              title="Narudžbe"
              value={totalOrders}
              change="↗ 24%"
              gradient="from-gray-900 to-black"
            />
          </div>

          {/* Charts - Responsive Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
            
            <ChartCard icon={Activity} title="Trend narudžbi">
              <ResponsiveContainer width="100%" height={200} className="sm:h-60">
                <LineChart data={ordersData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis 
                    dataKey="month" 
                    stroke="#9CA3AF" 
                    fontSize={12}
                    angle={-45}
                    textAnchor="end"
                    height={60}
                    className="sm:text-sm"
                  />
                  <YAxis stroke="#9CA3AF" fontSize={12} className="sm:text-sm" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#1F2937', 
                      border: '1px solid #EAB308',
                      fontSize: '12px'
                    }} 
                  />
                  <Line type="monotone" dataKey="orders" stroke="#EAB308" strokeWidth={2} className="sm:stroke-3" />
                </LineChart>
              </ResponsiveContainer>
            </ChartCard>

            <ChartCard icon={BarChart3} title="Mjesečne narudžbe">
              <ResponsiveContainer width="100%" height={200} className="sm:h-60">
                <BarChart data={ordersData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis 
                    dataKey="month" 
                    stroke="#9CA3AF" 
                    fontSize={12}
                    angle={-45}
                    textAnchor="end"
                    height={60}
                    className="sm:text-sm"
                  />
                  <YAxis stroke="#9CA3AF" fontSize={12} className="sm:text-sm" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#1F2937', 
                      border: '1px solid #EAB308',
                      fontSize: '12px'
                    }} 
                  />
                  <Bar dataKey="orders" fill="#EAB308" radius={[4, 4, 0, 0]} className="sm:radius-[8,8,0,0]" />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>

            <ChartCard icon={Activity} title="Kategorije proizvoda">
              <ResponsiveContainer width="100%" height={200} className="sm:h-60">
                <PieChart>
                  <Pie 
                    data={categoryData} 
                    dataKey="count" 
                    nameKey="category" 
                    cx="50%" 
                    cy="50%" 
                    outerRadius={60}
                    className="sm:outerRadius-80"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={index} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#1F2937', 
                      border: '1px solid #EAB308',
                      fontSize: '12px'
                    }} 
                  />
                  <Legend 
                    wrapperStyle={{ 
                      color: '#9CA3AF',
                      fontSize: '12px'
                    }} 
                  />
                </PieChart>
              </ResponsiveContainer>
            </ChartCard>

            <ChartCard icon={TrendingUp} title="Rast">
              <ResponsiveContainer width="100%" height={200} className="sm:h-60">
                <BarChart data={ordersData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis 
                    dataKey="month" 
                    stroke="#9CA3AF" 
                    fontSize={12}
                    angle={-45}
                    textAnchor="end"
                    height={60}
                    className="sm:text-sm"
                  />
                  <YAxis stroke="#9CA3AF" fontSize={12} className="sm:text-sm" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#1F2937', 
                      border: '1px solid #EAB308',
                      fontSize: '12px'
                    }} 
                  />
                  <Bar dataKey="orders" fill="#F59E0B" radius={[4, 4, 0, 0]} className="sm:radius-[8,8,0,0]" />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>
          </div>

          {/* Products Table */}
          <div className="rounded-xl lg:rounded-2xl bg-gradient-to-br from-gray-900 to-black border border-yellow-500/20 shadow-xl">
            
            {/* Table Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 sm:p-6 border-b border-yellow-500/20">
              <div className="flex items-center gap-3 mb-4 sm:mb-0">
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-yellow-500/10 flex items-center justify-center">
                  <Package className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-500" />
                </div>
                <h3 className="text-lg sm:text-xl font-semibold text-yellow-500">Inventar proizvoda</h3>
              </div>
              
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="lg:hidden flex items-center gap-2 px-3 py-2 rounded-lg bg-yellow-500/10 border border-yellow-500/30 text-yellow-500 text-sm"
                >
                  <Filter className="w-4 h-4" />
                  Filter
                </button>
                <div className="text-xs sm:text-sm text-gray-400">
                  {filteredProducts.length} proizvoda
                </div>
              </div>
            </div>

            {/* Filters */}
            <div className={`p-4 sm:p-6 border-b border-yellow-500/20 ${showFilters ? 'block' : 'hidden lg:block'}`}>
              <label className="block text-sm font-medium text-gray-400 mb-2">Filter po kategoriji:</label>
              <select 
                value={selectedCategory || ''} 
                onChange={(e) => setSelectedCategory(e.target.value ? Number(e.target.value) : null)}
                className="w-full sm:w-auto bg-gray-800 border border-yellow-500/30 rounded-lg px-4 py-2 text-yellow-500 focus:border-yellow-500 focus:outline-none text-sm"
              >
                <option value="">Sve kategorije</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
            </div>
            
            {/* Mobile Cards View */}
            <div className="block lg:hidden">
              <div className="space-y-3 p-4">
                {currentProducts.map((p) => {
                  const invData = getInventoryStatus(p.id)
                  return (
                    <div key={p.id} className="bg-gray-800/50 rounded-lg p-4 border border-gray-700">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h4 className="font-semibold text-gray-300 text-sm">{p.name}</h4>
                          <p className="text-yellow-500 font-mono text-xs">#{p.id}</p>
                        </div>
                        <span className="text-yellow-500 font-bold text-sm">{p.price} €</span>
                      </div>
                      
                      <div className="flex items-center justify-between text-xs">
                        <span className="px-2 py-1 rounded-full bg-yellow-500/10 text-yellow-500 border border-yellow-500/20">
                          {p.category_name}
                        </span>
                        <div className="flex items-center gap-3">
                          <span className="text-gray-400">Količina: {invData.quantity}</span>
                          <span className={`px-2 py-1 rounded text-xs ${
                            invData.status === 'active' ? 'bg-green-500/20 text-green-400' :
                            invData.status === 'low_stock' ? 'bg-yellow-500/20 text-yellow-400' :
                            'bg-red-500/20 text-red-400'
                          }`}>
                            {invData.status}
                          </span>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Desktop Table View */}
            <div className="hidden lg:block overflow-auto">
              <table className="w-full">
                <thead className="border-b border-yellow-500/30">
                  <tr>
                    <th className="h-12 px-6 text-left font-semibold text-yellow-500">ID</th>
                    <th className="h-12 px-6 text-left font-semibold text-yellow-500">Naziv</th>
                    <th className="h-12 px-6 text-left font-semibold text-yellow-500">Cijena</th>
                    <th className="h-12 px-6 text-left font-semibold text-yellow-500">Kategorija</th>
                    <th className="h-12 px-6 text-left font-semibold text-yellow-500">Količina</th>
                    <th className="h-12 px-6 text-left font-semibold text-yellow-500">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {currentProducts.map((p) => {
                    const invData = getInventoryStatus(p.id)
                    return (
                      <tr key={p.id} className="border-b border-gray-800 hover:bg-yellow-500/5 transition-colors">
                        <td className="p-6 font-mono text-yellow-500 font-bold">#{p.id}</td>
                        <td className="p-6 text-gray-300">{p.name}</td>
                        <td className="p-6 text-yellow-500 font-semibold">{p.price} €</td>
                        <td className="p-6">
                          <span className="px-3 py-1 rounded-full bg-yellow-500/10 text-yellow-500 text-xs border border-yellow-500/20">
                            {p.category_name}
                          </span>
                        </td>
                        <td className="p-6 text-gray-300">{invData.quantity}</td>
                        <td className="p-6">
                          <span className={`px-2 py-1 rounded text-xs ${
                            invData.status === 'active' ? 'bg-green-500/20 text-green-400' :
                            invData.status === 'low_stock' ? 'bg-yellow-500/20 text-yellow-400' :
                            'bg-red-500/20 text-red-400'
                          }`}>
                            {invData.status}
                          </span>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 p-4 sm:p-6 border-t border-gray-800">
              <button
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 sm:px-6 py-2 sm:py-3 rounded-lg bg-yellow-500/10 border border-yellow-500/30 text-yellow-500 font-semibold hover:bg-yellow-500/20 transition-all disabled:opacity-30 text-sm"
              >
                <ChevronLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Prethodna</span>
              </button>
              
              <div className="px-4 sm:px-6 py-2 sm:py-3 rounded-lg bg-gradient-to-r from-yellow-500 to-yellow-600 text-black font-bold text-sm">
                {currentPage} od {totalPages}
              </div>

              <button
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 sm:px-6 py-2 sm:py-3 rounded-lg bg-yellow-500/10 border border-yellow-500/30 text-yellow-500 font-semibold hover:bg-yellow-500/20 transition-all disabled:opacity-30 text-sm"
              >
                <span className="hidden sm:inline">Sljedeća</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}