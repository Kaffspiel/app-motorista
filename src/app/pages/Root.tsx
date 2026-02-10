import { Outlet } from 'react-router';
import BottomNav from '../components/BottomNav';

export default function Root() {
  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <Outlet />
      <BottomNav />
    </div>
  );
}
