import { useState } from 'react';
import { MediaFilter } from '../components/gallery/MediaFilter';
import { GalleryGrid } from '../components/gallery/GalleryGrid';
import { SectionHeading } from '../components/common/SectionHeading';

const GalleryPage = () => {
  const [filter, setFilter] = useState('All');
  return (
    <div className="space-y-10">
      <SectionHeading
        eyebrow="Gallery"
        title="Vertical videos & photo stories"
        description="Upload real footage via the admin portal to power this feed."
      />
      <MediaFilter active={filter} onChange={setFilter} />
      <GalleryGrid filter={filter} />
    </div>
  );
};

export default GalleryPage;
