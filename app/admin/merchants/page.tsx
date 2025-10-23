import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export default async function MerchantsPage() {
  // In a real app, you'd fetch merchants from the database
  const merchants = [
    { id: '1', storeName: 'Tech Store', email: 'tech@example.com', products: 45, revenue: 12500, status: 'Active', createdAt: '2025-01-10' },
    { id: '2', storeName: 'Fashion Hub', email: 'fashion@example.com', products: 120, revenue: 28900, status: 'Active', createdAt: '2025-01-12' },
    { id: '3', storeName: 'Home Essentials', email: 'home@example.com', products: 78, revenue: 15600, status: 'Active', createdAt: '2025-01-15' },
    { id: '4', storeName: 'Sports Gear', email: 'sports@example.com', products: 32, revenue: 8700, status: 'Inactive', createdAt: '2025-01-18' },
  ]

  return (
    <div className="p-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Merchants</h1>
          <p className="mt-2 text-slate-600">
            Manage all merchants and their stores
          </p>
        </div>
        <Button variant="primary">Add Merchant</Button>
      </div>

      {/* Stats */}
      <div className="mb-6 grid gap-6 sm:grid-cols-3">
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold">{merchants.length}</div>
            <p className="text-sm text-slate-600">Total Merchants</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold">{merchants.filter(m => m.status === 'Active').length}</div>
            <p className="text-sm text-slate-600">Active Merchants</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold">${merchants.reduce((sum, m) => sum + m.revenue, 0).toLocaleString()}</div>
            <p className="text-sm text-slate-600">Total Revenue</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Merchants</CardTitle>
          <CardDescription>A list of all registered merchants</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="pb-3 text-left text-sm font-medium text-slate-600">Store Name</th>
                  <th className="pb-3 text-left text-sm font-medium text-slate-600">Email</th>
                  <th className="pb-3 text-left text-sm font-medium text-slate-600">Products</th>
                  <th className="pb-3 text-left text-sm font-medium text-slate-600">Revenue</th>
                  <th className="pb-3 text-left text-sm font-medium text-slate-600">Status</th>
                  <th className="pb-3 text-left text-sm font-medium text-slate-600">Created</th>
                  <th className="pb-3 text-left text-sm font-medium text-slate-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {merchants.map((merchant) => (
                  <tr key={merchant.id} className="border-b border-slate-100">
                    <td className="py-4 text-sm font-medium">{merchant.storeName}</td>
                    <td className="py-4 text-sm text-slate-600">{merchant.email}</td>
                    <td className="py-4 text-sm">{merchant.products}</td>
                    <td className="py-4 text-sm font-medium">${merchant.revenue.toLocaleString()}</td>
                    <td className="py-4 text-sm">
                      <span className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ${
                        merchant.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                      }`}>
                        {merchant.status}
                      </span>
                    </td>
                    <td className="py-4 text-sm text-slate-600">{merchant.createdAt}</td>
                    <td className="py-4 text-sm">
                      <div className="flex space-x-2">
                        <Button variant="outline" size="sm">View</Button>
                        <Button variant="ghost" size="sm">Edit</Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
