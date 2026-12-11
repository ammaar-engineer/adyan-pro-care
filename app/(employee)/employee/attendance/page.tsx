import type { Metadata } from "next";
import { AttendancePanel } from "./_components/attendance-panel";

export const metadata: Metadata = { title: "Absensi" };

export default function EmployeeAttendancePage() {
  return (
    <div>
      <h1 className="mb-4 text-lg font-bold text-ink">Absensi</h1>
      <AttendancePanel />
    </div>
  );
}
