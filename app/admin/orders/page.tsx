import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export default async function OrdersPage() {
  // In a real app, you'd fetch orders from the database
  const orders = [
    { id: '1', orderNumber: 'ORD-0001', customer: 'John Doe', total: 249.98, status: 'PENDING', items: 2, date: '2025-01-23' },
    { id: '2', orderNumber: 'ORD-0002', customer: 'Jane Smith', total: 79.99, status: 'PROCESSING', items: 1, date: '2025-01-23' },
    { id: '3', orderNumber: 'ORD-0003', customer: 'Bob Johnson', total: 189.97, status: 'SHIPPED', items: 3, date: '2025-01-22' },
    { id: '4', orderNumber: 'ORD-0004', customer: 'Alice Williams', total: 299.99, status: 'DELIVERED', items: 1, date: '2025-01-21' },
    { id: '5', orderNumber: 'ORD-0005', customer: 'Charlie Brown', total: 159.98, status: 'CANCELLED', items: 2, date: '2025-01-20' },
  ]

  const statusColors = {
    PENDING: 'bg-yellow-100 text-yellow-800',
    PROCESSING: 'bg-blue-100 text-blue-800',
    SHIPPED: 'bg-purple-100 text-purple-800',
    DELIVERED: 'bg-green-100 text-green-800',
    CANCELLED: 'bg-red-100 text-red-800',
  }

  return (
    <div className="p-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Orders</h1>
          <p className="mt-2 text-slate-600">
            Monitor and manage all orders
          </p>
        </div>
        <Button variant="primary">Export Orders</Button>
      </div>

      {/* Stats */}
      <div className="mb-6 grid gap-6 sm:grid-cols-5">
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold">{orders.length}</div>
            <p className="text-sm text-slate-600">Total Orders</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-yellow-600">{orders.filter(o => o.status === 'PENDING').length}</div>
            <p className="text-sm text-slate-600">Pending</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-blue-600">{orders.filter(o => o.status === 'PROCESSING').length}</div>
            <p className="text-sm text-slate-600">Processing</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-purple-600">{orders.filter(o => o.status === 'SHIPPED').length}</div>
            <p className="text-sm text-slate-600">Shipped</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-green-600">{orders.filter(o => o.status === 'DELIVERED').length}</div>
            <p className="text-sm text-slate-600">Delivered</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Orders</CardTitle>
          <CardDescription>Complete list of platform orders</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="pb-3 text-left text-sm font-medium text-slate-600">Order Number</th>
                  <th className="pb-3 text-left text-sm font-medium text-slate-600">Customer</th>
                  <th className="pb-3 text-left text-sm font-medium text-slate-600">Items</th>
                  <th className="pb-3 text-left text-sm font-medium text-slate-600">Total</th>
                  <th className="pb-3 text-left text-sm font-medium text-slate-600">Status</th>
                  <th className="pb-3 text-left text-sm font-medium text-slate-600">Date</th>
                  <th className="pb-3 text-left text-sm font-medium text-slate-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id} className="border-b border-slate-100">
                    <td className="py-4 text-sm font-medium">{order.orderNumber}</td>
                    <td className="py-4 text-sm text-slate-600">{order.customer}</td>
                    <td className="py-4 text-sm">{order.items}</td>
                    <td className="py-4 text-sm font-medium">${order.total.toFixed(2)}</td>
                    <td className="py-4 text-sm">
                      <span className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ${
                        statusColors[order.status as keyof typeof statusColors]
                      }`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="py-4 text-sm text-slate-600">{order.date}</td>
                    <td className="py-4 text-sm">
                      <div className="flex space-x-2">
                        <Button variant="outline" size="sm">View</Button>
                        <Button variant="ghost" size="sm">Update</Button>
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
