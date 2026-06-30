import React, { useState } from 'react';
import { Video } from 'lucide-react';

interface GoogleMeetControllerProps {
  appointmentId: string;
}

export default function GoogleMeetController({ appointmentId }: GoogleMeetControllerProps) {
  const [loading, setLoading] = useState(false);

  const handleCreateMeet = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/meet', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          // Assuming authorization is handled by the backend via session/cookies
        },
        body: JSON.stringify({ appointmentId }),
      });
      const data = await response.json();
      if (data.meetLink) {
        window.open(data.meetLink, '_blank');
      } else {
        alert('Could not create meeting link: ' + (data.message || 'Unknown error'));
      }
    } catch (err) {
      console.error('Error creating meeting:', err);
      alert('Error creating meeting');
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleCreateMeet}
      disabled={loading}
      className="flex-1 py-1.5 bg-emerald-600 hover:bg-emerald-700 transition-colors text-white font-mono text-[9px] font-black tracking-widest uppercase rounded-lg cursor-pointer flex items-center justify-center gap-1 shadow-xs"
    >
      {loading ? 'Creating...' : <><Video className="w-3 h-3 text-white" /><span>JOIN CONSULTATION</span></>}
    </button>
  );
}
