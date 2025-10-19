import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { User, Package, LogOut } from 'lucide-react';

const AccountPage = ({ user, onLogout }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate('/');
  };

  if (!user) {
    navigate('/login');
    return null;
  }

  return (
    <div className="min-h-screen pt-20 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-serif mb-8">My Account</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Account Info */}
          <div className="md:col-span-2 bg-white rounded-lg p-6 space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center">
                <User size={32} className="text-gray-600" />
              </div>
              <div>
                <h2 className="text-2xl font-semibold">{user.name}</h2>
                <p className="text-gray-600">{user.email}</p>
              </div>
            </div>

            <div className="border-t pt-4 space-y-3">
              <h3 className="font-semibold text-lg">Account Details</h3>
              <div className="text-sm text-gray-600">
                <p>Member since: January 2025</p>
                <p>Account Status: Active</p>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="space-y-4">
            <div className="bg-white rounded-lg p-6 space-y-3">
              <h3 className="font-semibold">Quick Actions</h3>
              <Button
                variant="outline"
                className="w-full justify-start"
                onClick={() => navigate('/cart')}
              >
                <Package size={18} className="mr-2" />
                View Cart
              </Button>
              <Button
                variant="outline"
                className="w-full justify-start text-red-600 hover:text-red-700"
                onClick={handleLogout}
              >
                <LogOut size={18} className="mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>

        {/* Order History */}
        <div className="mt-8 bg-white rounded-lg p-6">
          <h2 className="text-2xl font-semibold mb-4">Order History</h2>
          <div className="text-center py-12 text-gray-500">
            <Package size={48} className="mx-auto mb-4 text-gray-300" />
            <p>No orders yet</p>
            <Button
              className="mt-4 bg-black text-white hover:bg-gray-800"
              onClick={() => navigate('/all-products')}
            >
              Start Shopping
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccountPage;
