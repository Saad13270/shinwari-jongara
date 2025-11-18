import { AdminSidebar } from '../components/admin/AdminSidebar';
import { MenuManager } from '../components/admin/MenuManager';
import { ReservationManager } from '../components/admin/ReservationManager';
import { MediaUploader } from '../components/admin/MediaUploader';
import { DailySpecials } from '../components/admin/DailySpecials';
import { StatCard } from '../components/common/StatCard';

const AdminDashboard = () => (
  <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
    <AdminSidebar />
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-3">
        <StatCard label="Orders Today" value="128" helper="Live sync via InstantDB" />
        <StatCard label="Reservations" value="24" helper="Next 24 hours" />
        <StatCard label="Delivery Riders" value="06" helper="Online" />
      </div>
      <MenuManager />
      <ReservationManager />
      <div className="grid gap-6 md:grid-cols-2">
        <MediaUploader />
        <DailySpecials />
      </div>
    </div>
  </div>
);

export default AdminDashboard;
