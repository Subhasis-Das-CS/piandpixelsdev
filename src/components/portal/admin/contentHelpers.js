export const CONTENT_SECTIONS = [
  {
    id: 'lectures',
    label: 'Recorded Lectures',
    shortLabel: 'Lectures',
    defaultType: 'video',
    badge: 'bg-rose-50 text-rose-700 border-rose-200',
    accent: 'text-rose-600',
  },
  {
    id: 'revision',
    label: 'Revision & Board PYQs',
    shortLabel: 'Revision & PYQs',
    defaultType: 'video',
    badge: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    accent: 'text-indigo-600',
  },
  {
    id: 'worksheets',
    label: 'Worksheets & PDFs',
    shortLabel: 'Worksheets',
    defaultType: 'pdf',
    badge: 'bg-blue-50 text-blue-700 border-blue-200',
    accent: 'text-blue-600',
  },
  {
    id: 'practicals',
    label: 'Practical & Code Demos',
    shortLabel: 'Code Demos',
    defaultType: 'video',
    badge: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    accent: 'text-emerald-600',
  },
  {
    id: 'announcements',
    label: 'Class Notices & Updates',
    shortLabel: 'Notices',
    defaultType: 'announcement',
    badge: 'bg-amber-50 text-amber-800 border-amber-200',
    accent: 'text-amber-600',
  },
];

export const getSectionMeta = (sectionId) =>
  CONTENT_SECTIONS.find((s) => s.id === sectionId) || CONTENT_SECTIONS[0];

// Automatically maps older portal_content docs (which only had `type`) into organized sections
export const resolveContentSection = (item = {}) => {
  if (item.section && CONTENT_SECTIONS.some((s) => s.id === item.section)) {
    return item.section;
  }
  if (item.type === 'pdf') return 'worksheets';
  if (item.type === 'announcement') return 'announcements';
  return 'lectures';
};

export const extractYouTubeId = (url = '') => {
  const clean = String(url || '').trim();
  if (!clean) return null;
  const match = clean.match(
    /(?:youtube\.com\/(?:watch\?.*v=|embed\/|shorts\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/
  );
  return match ? match[1] : null;
};

export const getYouTubeThumbnail = (url = '') => {
  const id = extractYouTubeId(url);
  return id ? `https://img.youtube.com/vi/${id}/hqdefault.jpg` : null;
};

export const getMediaEmbedInfo = (url = '') => {
  const clean = String(url || '').trim();
  if (!clean) return { kind: 'none', embedUrl: null, youtubeId: null, thumbnail: null };

  const ytId = extractYouTubeId(clean);
  if (ytId) {
    return {
      kind: 'youtube',
      youtubeId: ytId,
      embedUrl: `https://www.youtube-nocookie.com/embed/${ytId}?rel=0&modestbranding=1`,
      thumbnail: `https://img.youtube.com/vi/${ytId}/hqdefault.jpg`,
    };
  }

  const driveMatch = clean.match(/drive\.google\.com\/file\/d\/([^/]+)/);
  if (driveMatch) {
    return {
      kind: 'drive',
      youtubeId: null,
      embedUrl: `https://drive.google.com/file/d/${driveMatch[1]}/preview`,
      thumbnail: null,
    };
  }

  return { kind: 'link', embedUrl: clean, youtubeId: null, thumbnail: null };
};

export const formatContentDate = (iso) => {
  if (!iso) return '';
  try {
    return new Date(iso).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return String(iso);
  }
};