import { useState, useEffect } from 'react';
import Head from 'next/head';
import { 
  Home as HomeIcon, 
  Calendar, 
  MessageSquare, 
  User, 
  MapPin, 
  CalendarDays, 
  Clock,
  Bell,
  Briefcase,
  ChevronRight,
  LogOut,
  X,
  FileText
} from 'lucide-react';

interface User {
  id: string;
  name: string;
  email: string;
}

interface Shift {
  id: string;
  title: string;
  description: string | null;
  facilityName: string;
  location: string | null;
  startsAt: string;
  endsAt: string;
  hourlyRateCents: number;
  status: string;
  hiredProviderId: string | null;
  userApplication: {
    id: string;
    status: string;
  } | null;
  hasUserApplied: boolean;
}

interface Application {
  id: string;
  status: string;
  shift: Shift;
}

export default function Home() {
  const [users, setUsers] = useState<User[]>([]);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [shifts, setShifts] = useState<Shift[]>([]);
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'home' | 'shifts' | 'applications'>('home');
  const [selectedShift, setSelectedShift] = useState<Shift | null>(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetchUsers();
  }, []);

  useEffect(() => {
    if (currentUser) {
      fetchShifts();
      fetchApplications();
    }
  }, [currentUser]);

  const fetchUsers = async () => {
    try {
      const response = await fetch('/api/_meta-users');
      const data = await response.json();
      setUsers(data);
      if (data.length > 0) {
        const peter = data.find((u: User) => u.name === 'Peter Parker') || data[0];
        setCurrentUser(peter);
      }
    } catch (error) {
      console.error('Error fetching users:', error);
    }
  };

  const fetchShifts = async () => {
    if (!currentUser) return;
    try {
      const response = await fetch(`/api/shifts?userId=${currentUser.id}`);
      const data = await response.json();
      setShifts(data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching shifts:', error);
      setLoading(false);
    }
  };

  const fetchApplications = async () => {
    if (!currentUser) return;
    try {
      const response = await fetch(`/api/applications?userId=${currentUser.id}`);
      const data = await response.json();
      setApplications(data);
    } catch (error) {
      console.error('Error fetching applications:', error);
    }
  };

  const handleApply = async (shiftId: string) => {
    if (!currentUser) return;
    try {
      const response = await fetch('/api/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: currentUser.id, shiftId }),
      });
      if (response.ok) {
        fetchShifts();
        fetchApplications();
      } else {
        const error = await response.json();
        alert(error.error || 'Failed to apply');
      }
    } catch (error) {
      console.error('Error applying for shift:', error);
      alert('Failed to apply for shift');
    }
  };

  const handleWithdraw = async (shiftId: string) => {
    if (!currentUser) return;
    try {
      const response = await fetch('/api/withdraw', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: currentUser.id, shiftId }),
      });
      if (response.ok) {
        fetchShifts();
        fetchApplications();
      } else {
        const error = await response.json();
        alert(error.error || 'Failed to withdraw');
      }
    } catch (error) {
      console.error('Error withdrawing application:', error);
      alert('Failed to withdraw application');
    }
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const options: Intl.DateTimeFormatOptions = { 
      weekday: 'short', 
      month: 'short', 
      day: 'numeric' 
    };
    return date.toLocaleDateString('en-US', options);
  };

  const formatTime = (startStr: string, endStr: string) => {
    const start = new Date(startStr);
    const end = new Date(endStr);
    const formatTimeOnly = (date: Date) => {
      return date.toLocaleTimeString('en-US', { 
        hour: 'numeric', 
        minute: '2-digit',
        hour12: true 
      });
    };
    return `${formatTimeOnly(start)} to ${formatTimeOnly(end)}`;
  };

  const formatHourlyRate = (cents: number) => {
    return `$${(cents / 100).toFixed(2)}/hr`;
  };

  const calculateDuration = (startStr: string, endStr: string) => {
    const start = new Date(startStr);
    const end = new Date(endStr);
    const hours = Math.abs(end.getTime() - start.getTime()) / 36e5;
    return `${hours} hrs`;
  };

  const upcomingShifts = applications.filter(
    app => app.status === 'APPLIED' && app.shift.status === 'OPEN'
  );
  
  const availableShifts = shifts.filter(
    shift => shift.status === 'OPEN' && !shift.hasUserApplied
  );

  return (
    <>
      <Head>
        <title>ShiftRx - Healthcare Staffing Marketplace</title>
        <meta name="description" content="Healthcare staffing marketplace" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="flex h-screen bg-gray-50">
        <aside className="w-56 bg-white border-r border-gray-200 flex flex-col">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center">
                <Briefcase className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-xl font-bold text-gray-900">ShiftRx</h1>
            </div>
          </div>

          <nav className="flex-1 p-4">
            <div className="space-y-1">
              <button
                onClick={() => setActiveTab('home')}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === 'home'
                    ? 'bg-blue-50 text-blue-700'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <HomeIcon className="w-5 h-5" />
                Home
              </button>
              <button
                onClick={() => setActiveTab('shifts')}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === 'shifts'
                    ? 'bg-blue-50 text-blue-700'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <Calendar className="w-5 h-5" />
                Shifts
              </button>
              <button
                onClick={() => setActiveTab('applications')}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === 'applications'
                    ? 'bg-blue-50 text-blue-700'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <FileText className="w-5 h-5" />
                Applications
              </button>
              <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100">
                <MessageSquare className="w-5 h-5" />
                Messages
              </button>
              <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100">
                <User className="w-5 h-5" />
                Account
              </button>
            </div>
          </nav>

          <div className="p-4 border-t border-gray-200">
            <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100">
              <LogOut className="w-5 h-5" />
              Log out
            </button>
            <div className="mt-3 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-semibold">
                {currentUser?.name.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">{currentUser?.name}</p>
                <p className="text-xs text-gray-500 truncate">{currentUser?.email}</p>
              </div>
            </div>
          </div>
        </aside>

        <main className="flex-1 overflow-y-auto">
          <div className="max-w-6xl mx-auto p-8">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-3xl font-bold text-gray-900">
                  Hi, {currentUser?.name || 'Loading...'}
                </h2>
              </div>
              <div className="flex items-center gap-4">
                <button className="p-2 rounded-lg hover:bg-gray-100">
                  <Bell className="w-5 h-5 text-gray-600" />
                </button>
                <select
                  value={currentUser?.id || ''}
                  onChange={(e) => {
                    const user = users.find(u => u.id === e.target.value);
                    if (user) setCurrentUser(user);
                  }}
                  className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {users.map(user => (
                    <option key={user.id} value={user.id}>
                      {user.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {activeTab === 'home' && (
              <>
                <div className="grid grid-cols-2 gap-4 mb-8">
                  <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-6 text-white">
                    <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
                      Bonus Time 🎉
                    </h3>
                    <p className="text-blue-50 text-sm mb-4">
                      Your first shift comes with a $50 bonus!
                    </p>
                    <button className="bg-white text-blue-600 px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-50 flex items-center gap-2">
                      Book a shift
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="bg-gradient-to-br from-teal-500 to-teal-600 rounded-2xl p-6 text-white">
                    <h3 className="text-lg font-semibold mb-2">Complete your background check</h3>
                    <p className="text-teal-50 text-sm mb-4">
                      Fill out the background check form with KarmaCheck.
                    </p>
                    <button className="bg-white text-teal-600 px-4 py-2 rounded-lg text-sm font-medium hover:bg-teal-50 flex items-center gap-2">
                      Start now
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {upcomingShifts.length > 0 && (
                  <div className="mb-8">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-xl font-bold text-gray-900">Upcoming shifts</h3>
                      <button 
                        onClick={() => setActiveTab('shifts')}
                        className="text-sm font-medium text-blue-600 hover:text-blue-700 flex items-center gap-1"
                      >
                        View all
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      {upcomingShifts.slice(0, 2).map((app) => (
                        <div key={app.id} className="bg-white rounded-xl p-6 border border-gray-200">
                          <div className="flex items-start justify-between mb-4">
                            <div>
                              <h4 className="font-semibold text-gray-900 mb-1">Upcoming Shift</h4>
                              <span className="inline-block px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded">
                                Applied
                              </span>
                            </div>
                          </div>
                          <div className="space-y-2 mb-4">
                            <div className="flex items-start gap-2 text-sm">
                              <MapPin className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
                              <div>
                                <p className="font-medium text-gray-900">{app.shift.facilityName}</p>
                                <p className="text-gray-600 text-xs">{app.shift.location}</p>
                              </div>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-gray-600">
                              <CalendarDays className="w-4 h-4 text-gray-400" />
                              {formatDate(app.shift.startsAt)} • {calculateDuration(app.shift.startsAt, app.shift.endsAt)}
                            </div>
                            <div className="flex items-center gap-2 text-sm text-gray-600">
                              <Clock className="w-4 h-4 text-gray-400" />
                              {formatTime(app.shift.startsAt, app.shift.endsAt)}
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <button 
                              onClick={() => handleWithdraw(app.shift.id)}
                              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50"
                            >
                              Cancel
                            </button>
                            <button className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700">
                              Message
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}

            <div className="mb-8">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-gray-900">
                  {activeTab === 'shifts' ? 'All Available Shifts' : 'Explore available shifts'}
                </h3>
                {activeTab === 'home' && (
                  <button 
                    onClick={() => setActiveTab('shifts')}
                    className="text-sm font-medium text-blue-600 hover:text-blue-700 flex items-center gap-1"
                  >
                    View all
                    <ChevronRight className="w-4 h-4" />
                  </button>
                )}
              </div>

              {loading ? (
                <div className="text-center py-12">
                  <p className="text-gray-500">Loading shifts...</p>
                </div>
              ) : availableShifts.length === 0 ? (
                <div className="text-center py-12 bg-white rounded-xl border border-gray-200">
                  <p className="text-gray-500">No available shifts at the moment</p>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-4">
                  {(activeTab === 'shifts' ? availableShifts : availableShifts.slice(0, 2)).map((shift) => (
                    <div 
                      key={shift.id} 
                      onClick={() => {
                        setSelectedShift(shift);
                        setShowModal(true);
                      }}
                      className="bg-white rounded-xl p-6 border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-1">{shift.title}</h4>
                          <p className="text-lg font-bold text-blue-600">
                            {formatHourlyRate(shift.hourlyRateCents)}
                          </p>
                        </div>
                      </div>
                      <div className="space-y-2 mb-4">
                        <div className="flex items-start gap-2 text-sm">
                          <MapPin className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
                          <div>
                            <p className="font-medium text-gray-900">{shift.facilityName}</p>
                            <p className="text-gray-600 text-xs">{shift.location}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <CalendarDays className="w-4 h-4 text-gray-400" />
                          {formatDate(shift.startsAt)} • {calculateDuration(shift.startsAt, shift.endsAt)}
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Clock className="w-4 h-4 text-gray-400" />
                          {formatTime(shift.startsAt, shift.endsAt)}
                        </div>
                      </div>
                      <button
                        className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700"
                      >
                        View Details
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {activeTab === 'home' && (
              <div className="bg-white rounded-xl p-6 border border-gray-200">
                <h3 className="text-xl font-bold text-gray-900 mb-6">Performance</h3>
                <div className="grid grid-cols-3 gap-6">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Performance Rating</p>
                    <p className="text-2xl font-bold text-gray-900">⭐ 5.0</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Attendance Score</p>
                    <p className="text-2xl font-bold text-gray-900">📅 135</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Shifts Completed</p>
                    <p className="text-2xl font-bold text-gray-900">📊 1</p>
                  </div>
                </div>
                <p className="text-xs text-gray-500 mt-4">
                  Your rating will appear once you've received at least 3 reviews.
                </p>
              </div>
            )}

            {activeTab === 'applications' && (
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">My Applications</h3>
                {loading ? (
                  <div className="text-center py-12">
                    <p className="text-gray-500">Loading applications...</p>
                  </div>
                ) : applications.length === 0 ? (
                  <div className="text-center py-12 bg-white rounded-xl border border-gray-200">
                    <p className="text-gray-500">You haven't applied to any shifts yet</p>
                    <button 
                      onClick={() => setActiveTab('shifts')}
                      className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700"
                    >
                      Browse Shifts
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {applications.map((app) => (
                      <div key={app.id} className="bg-white rounded-xl p-6 border border-gray-200">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h4 className="text-lg font-semibold text-gray-900">{app.shift.title}</h4>
                              <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                                app.status === 'APPLIED' ? 'bg-green-100 text-green-700' :
                                app.status === 'HIRED' ? 'bg-blue-100 text-blue-700' :
                                'bg-gray-100 text-gray-700'
                              }`}>
                                {app.status === 'APPLIED' ? 'Applied' : 
                                 app.status === 'HIRED' ? 'Hired' : 'Withdrawn'}
                              </span>
                            </div>
                            <p className="text-lg font-bold text-blue-600 mb-4">
                              {formatHourlyRate(app.shift.hourlyRateCents)}
                            </p>
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4 mb-4">
                          <div className="flex items-start gap-2 text-sm">
                            <MapPin className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
                            <div>
                              <p className="font-medium text-gray-900">{app.shift.facilityName}</p>
                              <p className="text-gray-600 text-xs">{app.shift.location}</p>
                            </div>
                          </div>
                          <div className="space-y-2">
                            <div className="flex items-center gap-2 text-sm text-gray-600">
                              <CalendarDays className="w-4 h-4 text-gray-400" />
                              {formatDate(app.shift.startsAt)} • {calculateDuration(app.shift.startsAt, app.shift.endsAt)}
                            </div>
                            <div className="flex items-center gap-2 text-sm text-gray-600">
                              <Clock className="w-4 h-4 text-gray-400" />
                              {formatTime(app.shift.startsAt, app.shift.endsAt)}
                            </div>
                          </div>
                        </div>
                        {app.shift.description && (
                          <p className="text-sm text-gray-600 mb-4">{app.shift.description}</p>
                        )}
                        <div className="flex gap-3">
                          {app.status === 'APPLIED' && (
                            <button
                              onClick={() => handleWithdraw(app.shift.id)}
                              className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50"
                            >
                              Withdraw Application
                            </button>
                          )}
                          <button
                            onClick={() => {
                              setSelectedShift(app.shift);
                              setShowModal(true);
                            }}
                            className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700"
                          >
                            View Details
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </main>

        {showModal && selectedShift && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6 border-b border-gray-200 flex items-center justify-between sticky top-0 bg-white">
                <h3 className="text-2xl font-bold text-gray-900">Shift Details</h3>
                <button
                  onClick={() => {
                    setShowModal(false);
                    setSelectedShift(null);
                  }}
                  className="p-2 hover:bg-gray-100 rounded-lg"
                >
                  <X className="w-5 h-5 text-gray-500" />
                </button>
              </div>
              
              <div className="p-6">
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-xl font-semibold text-gray-900">{selectedShift.title}</h4>
                    <p className="text-2xl font-bold text-blue-600">
                      {formatHourlyRate(selectedShift.hourlyRateCents)}
                    </p>
                  </div>
                  {selectedShift.description && (
                    <p className="text-gray-600 mb-4">{selectedShift.description}</p>
                  )}
                </div>

                <div className="space-y-4 mb-6">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-gray-900">{selectedShift.facilityName}</p>
                      <p className="text-gray-600 text-sm">{selectedShift.location}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <CalendarDays className="w-5 h-5 text-gray-400" />
                    <div>
                      <p className="font-medium text-gray-900">Schedule</p>
                      <p className="text-gray-600 text-sm">
                        {formatDate(selectedShift.startsAt)} • {calculateDuration(selectedShift.startsAt, selectedShift.endsAt)}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-gray-400" />
                    <div>
                      <p className="font-medium text-gray-900">Time</p>
                      <p className="text-gray-600 text-sm">
                        {formatTime(selectedShift.startsAt, selectedShift.endsAt)}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3">
                  {selectedShift.hasUserApplied ? (
                    <>
                      <button
                        onClick={() => {
                          handleWithdraw(selectedShift.id);
                          setShowModal(false);
                          setSelectedShift(null);
                        }}
                        className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50"
                      >
                        Withdraw Application
                      </button>
                      <button
                        onClick={() => {
                          setShowModal(false);
                          setSelectedShift(null);
                        }}
                        className="flex-1 px-4 py-3 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200"
                      >
                        Close
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => {
                          setShowModal(false);
                          setSelectedShift(null);
                        }}
                        className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={() => {
                          handleApply(selectedShift.id);
                          setShowModal(false);
                          setSelectedShift(null);
                        }}
                        className="flex-1 px-4 py-3 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700"
                      >
                        Apply for this Shift
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
