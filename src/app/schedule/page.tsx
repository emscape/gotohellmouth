import type { Metadata } from 'next';
import { Suspense } from 'react';
import { events } from '@/data/events';
import { rooms } from '@/data/rooms';
import ScheduleView from '@/components/schedule/ScheduleView';
import HeaderBar from '@/components/site/HeaderBar';
import CommunityLinks from '@/components/site/CommunityLinks';

export const metadata: Metadata = {
  title: 'Schedule — HellmouthCon 2027',
  description: 'The HellmouthCon 2027 schedule is not yet announced. The previous (2026) schedule is shown for reference.',
};

export default function SchedulePage() {
  const publicScheduleEvents = events.filter(
    event => !event.hidden && event.category !== 'autograph',
  );

  return (
    <div className="min-h-screen bg-[var(--color-hellmouth-950)]">
      <HeaderBar />
      <div className="max-w-6xl mx-auto px-4 py-10">
        <h1 className="font-display text-3xl text-[var(--color-hellmouth-50)] mb-2">
          Schedule
        </h1>
        <p className="text-[var(--color-moon-200)] mb-2 text-sm">
          June 12–13, 2027 · Torrance High School · All times Pacific
        </p>
        <div className="mb-8 rounded-md border border-[var(--color-hellmouth-700)] bg-[var(--color-hellmouth-950)] px-4 py-3 text-sm text-[var(--color-hellmouth-200)]">
          <strong>Content note:</strong> The 2027 schedule hasn&apos;t been announced yet. The previous schedule
          (HellmouthCon 2026, June 13–14) is still published below for reference only. Times, rooms, and guests will
          change.
        </div>
        <Suspense fallback={null}>
          <ScheduleView events={publicScheduleEvents} rooms={rooms} />
        </Suspense>
        <CommunityLinks />
      </div>
    </div>
  );
}
