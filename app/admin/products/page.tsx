import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export default async function ProductsPage() {
  // In a real app, you'd fetch products from the database
  const products = [
    { id: '1', name: 'Wireless Headphones', merchant: 'Tech Store', price: 129.99, stock: 45, status: 'Active', createdAt: '2025-01-15' },
    { id: '2', name: 'Summer Dress', merchant: 'Fashion Hub', price: 79.99, stock: 23, status: 'Active', createdAt: '2025-01-16' },
    { id: '3', name: 'Coffee Maker', merchant: 'Home Essentials', price: 89.99, stock: 12, status: 'Active', createdAt: '2025-01-17' },
    { id: '4', name: 'Running Shoes', merchant: 'Sports Gear', price: 149.99, stock: 0, status: 'Out of Stock', createdAt: '2025-01-18' },
    { id: '5', name: 'Smart Watch', merchant: 'Tech Store', price: 299.99, stock: 18, status: 'Active', createdAt: '2025-01-19' },
  ]

  return (
    <div className="p-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Products</h1>
          <p className="mt-2 text-slate-600">
            View and manage all products across merchants
          </p>
        </div>
        <Button variant="primary">Export Data</Button>
      </div>

      {/* Stats */}
      <div className="mb-6 grid gap-6 sm:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold">{products.length}</div>
            <p className="text-sm text-slate-600">Total Products</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold">{products.filter(p => p.status === 'Active').length}</div>
            <p className="text-sm text-slate-600">Active Products</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold">{products.filter(p => p.stock === 0).length}</div>
            <p className="text-sm text-slate-600">Out of Stock</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold">{products.reduce((sum, p) => sum + p.stock, 0)}</div>
            <p className="text-sm text-slate-600">Total Inventory</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Products</CardTitle>
          <CardDescription>Complete catalog of all merchant products</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="pb-3 text-left text-sm font-medium text-slate-600">Product Name</th>
                  <th className="pb-3 text-left text-sm font-medium text-slate-600">Merchant</th>
                  <th className="pb-3 text-left text-sm font-medium text-slate-600">Price</th>
                  <th className="pb-3 text-left text-sm font-medium text-slate-600">Stock</th>
                  <th className="pb-3 text-left text-sm font-medium text-slate-600">Status</th>
                  <th className="pb-3 text-left text-sm font-medium text-slate-600">Created</th>
                  <th className="pb-3 text-left text-sm font-medium text-slate-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product.id} className="border-b border-slate-100">
                    <td className="py-4 text-sm font-medium">{product.name}</td>
                    <td className="py-4 text-sm text-slate-600">{product.merchant}</td>
                    <td className="py-4 text-sm font-medium">${product.price}</td>
                    <td className="py-4 text-sm">
                      <span className={product.stock === 0 ? 'text-red-600' : ''}>
                        {product.stock}
                      </span>
                    </td>
                    <td className="py-4 text-sm">
                      <span className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ${
                        product.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                      }`}>
                        {product.status}
                      </span>
                    </td>
                    <td className="py-4 text-sm text-slate-600">{product.createdAt}</td>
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
