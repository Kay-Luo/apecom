import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export default async function UsersPage() {
  // In a real app, you'd fetch users from the database
  const users = [
    { id: '1', name: 'John Doe', email: 'john@example.com', role: 'CUSTOMER', status: 'Active', createdAt: '2025-01-15' },
    { id: '2', name: 'Jane Smith', email: 'jane@example.com', role: 'MERCHANT', status: 'Active', createdAt: '2025-01-18' },
    { id: '3', name: 'Bob Johnson', email: 'bob@example.com', role: 'CUSTOMER', status: 'Active', createdAt: '2025-01-20' },
    { id: '4', name: 'Alice Williams', email: 'alice@example.com', role: 'MERCHANT', status: 'Inactive', createdAt: '2025-01-22' },
  ]

  return (
    <div className="p-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Users</h1>
          <p className="mt-2 text-slate-600">
            Manage all users in the platform
          </p>
        </div>
        <Button variant="primary">Add User</Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Users</CardTitle>
          <CardDescription>A list of all users including their details</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="pb-3 text-left text-sm font-medium text-slate-600">Name</th>
                  <th className="pb-3 text-left text-sm font-medium text-slate-600">Email</th>
                  <th className="pb-3 text-left text-sm font-medium text-slate-600">Role</th>
                  <th className="pb-3 text-left text-sm font-medium text-slate-600">Status</th>
                  <th className="pb-3 text-left text-sm font-medium text-slate-600">Created</th>
                  <th className="pb-3 text-left text-sm font-medium text-slate-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.id} className="border-b border-slate-100">
                    <td className="py-4 text-sm font-medium">{user.name}</td>
                    <td className="py-4 text-sm text-slate-600">{user.email}</td>
                    <td className="py-4 text-sm">
                      <span className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ${
                        user.role === 'MERCHANT' ? 'bg-purple-100 text-purple-800' : 'bg-blue-100 text-blue-800'
                      }`}>
                        {user.role}
                      </span>
                    </td>
                    <td className="py-4 text-sm">
                      <span className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ${
                        user.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                      }`}>
                        {user.status}
                      </span>
                    </td>
                    <td className="py-4 text-sm text-slate-600">{user.createdAt}</td>
                    <td className="py-4 text-sm">
                      <div className="flex space-x-2">
                        <Button variant="outline" size="sm">Edit</Button>
                        <Button variant="ghost" size="sm">Delete</Button>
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
