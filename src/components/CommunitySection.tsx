import React, { useEffect, useRef, useState } from 'react';
import { navigate } from '../utils/navigation';
import { Camera, ChevronDown, HeartHandshake, Maximize2 } from 'lucide-react';
import { ImageLightboxModal, LightboxItem } from './ImageLightboxModal';

const pictures: LightboxItem[] = [
  { id: 'grupo', image: '/images/comunidad/7134df69-b6e0-4818-a383-969d1686718f.jpeg', title: 'Encuentro con la comunidad', description: 'Un momento compartido entre quienes participaron en el encuentro.' },
  { id: 'conversacion', image: '/images/comunidad/41fd5e0c-1a4c-43c9-a1f1-65acc7c527f3.jpeg', title: 'Conversación en torno a la mesa', description: 'Un espacio para reunirse y compartir con la comunidad.' },
  { id: 'equipo', image: '/images/comunidad/8c8356f1-a282-45f7-8606-cd261b66eb17.jpeg', title: 'Un encuentro para compartir', description: 'Personas participantes reunidas en la actividad.' },
  { id: 'mesa', image: '/images/comunidad/5d2ebcf0-2a71-4460-b4f1-26515af519f1.jpeg', title: 'Preparativos del encuentro', description: 'La mesa preparada para recibir a las personas participantes.' },
  { id: 'flores', image: '/images/comunidad/1ecfa94c-5c1f-4bba-bbac-9be48865c322.jpeg', title: 'Detalles de la mesa', description: 'Preparativos para compartir durante la actividad.' },
  { id: 'alimentos', image: '/images/comunidad/6a1e9665-73b4-4f42-88dd-6e5f22e7bb3e.jpeg', title: 'Una mesa para compartir', description: 'Detalles de la preparación del encuentro.' },
  { id: 'dulces', image: '/images/comunidad/7ebe7599-00f7-46e4-804c-70e69247e984.jpeg', title: 'Detalles del encuentro', description: 'Preparativos para recibir a la comunidad.' },
  { id: 'recepcion', image: '/images/comunidad/bc3f6934-f320-4936-ae80-5063af08347e.jpeg', title: 'Preparación de la mesa', description: 'Un detalle de la recepción de la actividad.' },
];

const escritoresPictures: LightboxItem[] = [
  { id: 'escritores-1', image: '/images/comunidad/escritores-de-chile/reunion-1.jpeg', title: 'Junta de Vecinos Escritores de Chile: encuentro con la comunidad', description: 'Personas reunidas durante la actividad con la Junta de Vecinos Escritores de Chile.' },
  { id: 'escritores-2', image: '/images/comunidad/escritores-de-chile/reunion-2.jpeg', title: 'Junta de Vecinos Escritores de Chile: conversación con vecinos', description: 'Otro momento de la reunión con la comunidad.' },
];

const comitePictures: LightboxItem[] = [
  { id: 'comite-1', image: '/images/comunidad/comite-escritores-chile/encuentro-1.jpeg', title: 'Conformación de comité Escritores de Chile: reunión comunitaria' },
  { id: 'comite-2', image: '/images/comunidad/comite-escritores-chile/encuentro-2.jpeg', title: 'Conformación de comité Escritores de Chile: participantes' },
  { id: 'comite-3', image: '/images/comunidad/comite-escritores-chile/encuentro-3.jpeg', title: 'Conformación de comité Escritores de Chile: conversación' },
  { id: 'comite-4', image: '/images/comunidad/comite-escritores-chile/encuentro-4.jpeg', title: 'Conformación de comité Escritores de Chile: encuentro' },
];

const communityActivities = [
  { id: 'san-carlos', title: 'Compartir en Junta de Vecinos en la localidad de San Carlos, Ñuble', count: 5 },
  { id: 'paillihue', title: 'Reunión informativa con vecinos de la Junta de Vecinos de Paillihue, Los Ángeles', count: 6 },
  { id: 'nuevo-amanecer', title: 'Organizando actividades recreativas para los vecinos de la Junta de Vecinos Nuevo Amanecer de Chillán Viejo', count: 6 },
].map(activity => ({
  ...activity,
  photos: Array.from({ length: activity.count }, (_, index): LightboxItem => ({
    id: `${activity.id}-${index + 1}`,
    image: `/images/comunidad/${activity.id}/foto-${index + 1}.jpeg`,
    title: `${activity.title} — fotografía ${index + 1}`,
  })),
}));

export const CommunitySection: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState(0);
  const [escritoresOpen, setEscritoresOpen] = useState(false);
  const [escritoresCurrent, setEscritoresCurrent] = useState(0);
  const [comiteOpen, setComiteOpen] = useState(false);
  const [comiteCurrent, setComiteCurrent] = useState(0);
  const [activityIndex, setActivityIndex] = useState<number | null>(null);
  const [activityPhoto, setActivityPhoto] = useState(0);
  const [playerVisible, setPlayerVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const videos = sectionRef.current?.querySelectorAll('video');
    if (!videos?.length) return;
    const visible = new Set<Element>();
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => entry.intersectionRatio >= 0.25 ? visible.add(entry.target) : visible.delete(entry.target));
      setPlayerVisible(visible.size > 0);
    }, { threshold: 0.25 });
    videos.forEach(video => observer.observe(video));
    return () => observer.disconnect();
  }, []);
  const photoButton = (photo: LightboxItem, index: number, show: (index: number) => void = i => { setCurrent(i); setOpen(true); }) => (
    <button key={photo.id} type="button" onClick={() => show(index)}
      aria-label={`Ampliar fotografía: ${photo.title}`}
      className="group relative block w-full overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100 text-left shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-kotai-800">
      <span className="block aspect-[4/3] overflow-hidden">
        <img src={photo.image} alt={photo.title} loading="lazy" className="h-full w-full object-cover motion-safe:group-hover:scale-105 transition-transform duration-300" />
      </span>
      <span className="flex min-h-14 items-center justify-between gap-3 bg-white px-4 py-3 text-sm font-semibold text-zinc-900">
        {photo.title}<Maximize2 size={18} className="shrink-0 text-kotai-800" aria-hidden="true" />
      </span>
    </button>
  );
  return (
    <section ref={sectionRef} id="vinculacion" aria-labelledby="vinculacion-title" data-player-visible={playerVisible} className="py-16 sm:py-24 bg-white border-b border-zinc-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12 items-end mb-10">
          <div className="md:col-span-7">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-kotai-50 border border-kotai-200 text-kotai-900 text-sm font-bold uppercase tracking-wider"><HeartHandshake size={17} aria-hidden="true" /> Cercanía y comunidad</div>
            <h2 id="vinculacion-title" className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-zinc-950">Vinculación con el medio</h2>
            <p className="mt-4 text-lg leading-relaxed text-zinc-600">Creemos que mejorar los hogares también comienza por encontrarnos y escucharnos. En Kotai valoramos el diálogo con las juntas de vecinos, dirigentes y familias, porque cada comunidad conoce de cerca sus propias necesidades.</p>
          </div>
          <div className="md:col-span-5 border-l-4 border-kotai-800 pl-5 py-1">
            <h3 className="text-xl font-bold text-zinc-900">Juntos con la comunidad</h3>
            <p className="mt-2 text-base leading-relaxed text-zinc-600">Estos espacios de conversación y cercanía nos permiten fortalecer los vínculos y seguir avanzando juntos.</p>
          </div>
        </div>

        {communityActivities.map((activity, groupIndex) => (
          <article key={activity.id} aria-labelledby={`${activity.id}-title`} className="mb-10 rounded-2xl border border-zinc-200 bg-zinc-50 p-5 sm:p-8">
            <p className="text-sm font-bold uppercase tracking-wider text-kotai-800">Vinculación con juntas de vecinos</p>
            <h3 id={`${activity.id}-title`} className="mt-2 mb-6 text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-950">{activity.title}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {activity.photos.slice(0, 3).map((photo, index) => photoButton(photo, index, i => { setActivityPhoto(i); setActivityIndex(groupIndex); }))}
            </div>
            <details className="mt-5 rounded-xl border border-zinc-200 bg-white p-4 sm:p-5">
              <summary className="min-h-11 cursor-pointer flex items-center gap-2 text-base font-bold text-kotai-800"><Camera size={20} aria-hidden="true" /> Ver más momentos{activity.id === 'san-carlos' ? ' y video' : ''} <ChevronDown size={20} className="ml-auto" aria-hidden="true" /></summary>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {activity.photos.slice(3).map((photo, index) => photoButton(photo, index + 3, i => { setActivityPhoto(i); setActivityIndex(groupIndex); }))}
              </div>
              {activity.id === 'san-carlos' && <div className="mt-6 max-w-sm">
                <h4 className="mb-3 text-base font-bold text-zinc-900">Video del encuentro en San Carlos</h4>
                <video controls playsInline preload="none" poster="/images/comunidad/san-carlos/video.jpg" className="w-full max-h-[520px] rounded-xl bg-zinc-950 object-contain" aria-label="Video del encuentro con la Junta de Vecinos en San Carlos">
                  <source src="/videos/encuentro-san-carlos.mp4" type="video/mp4" /> Tu navegador no puede reproducir este video.
                </video>
              </div>}
            </details>
          </article>
        ))}

        <article aria-labelledby="comite-title" className="mb-10 rounded-2xl border border-zinc-200 bg-zinc-50 p-5 sm:p-8">
          <p className="text-sm font-bold uppercase tracking-wider text-kotai-800">Vinculación con juntas de vecinos</p>
          <h3 id="comite-title" className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-950">Conformación de comité Escritores de Chile PDA 1 Los Ángeles</h3>
          <p className="mt-3 mb-6 text-base sm:text-lg leading-relaxed text-zinc-600">Imágenes del encuentro junto a la comunidad.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {comitePictures.map((photo, index) => photoButton(photo, index, i => { setComiteCurrent(i); setComiteOpen(true); }))}
          </div>
        </article>

        <article aria-labelledby="escritores-title" className="mb-14 rounded-2xl border border-zinc-200 bg-zinc-50 p-5 sm:p-8">
          <div className="max-w-3xl mb-6">
            <p className="text-sm font-bold uppercase tracking-wider text-kotai-800">Vinculación con juntas de vecinos</p>
            <h3 id="escritores-title" className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-950">Junta de Vecinos Escritores de Chile</h3>
            <p className="mt-3 text-base sm:text-lg leading-relaxed text-zinc-600">Compartimos espacios de encuentro y conversación con la Junta de Vecinos Escritores de Chile. Estas fotografías y videos reflejan momentos de cercanía y participación junto a su comunidad.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {escritoresPictures.map((photo, index) => photoButton(photo, index, i => { setEscritoresCurrent(i); setEscritoresOpen(true); }))}
          </div>
          <h4 className="mt-8 text-xl font-bold text-zinc-900">Videos de la actividad</h4>
          <p className="mt-2 text-sm text-zinc-600">Selecciona reproducir para ver cada video con su audio original.</p>
          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { title: 'Un momento para compartir', src: '/videos/escritores-de-chile-encuentro.mp4', poster: '/images/comunidad/escritores-de-chile/video-encuentro.jpg' },
              { title: 'Conversación con la comunidad', src: '/videos/escritores-de-chile-reunion.mp4', poster: '/images/comunidad/escritores-de-chile/video-reunion.jpg' },
            ].map(video => <figure key={video.src}>
              <div className="mx-auto max-w-sm overflow-hidden rounded-xl bg-zinc-950">
                <video controls playsInline preload="none" poster={video.poster} aria-label={`${video.title}: Junta de Vecinos Escritores de Chile`} className="block w-full aspect-[9/16] max-h-[520px] object-contain">
                  <source src={video.src} type="video/mp4" /> Tu navegador no puede reproducir este video.
                </video>
              </div>
              <figcaption className="mt-3 text-center text-base font-semibold text-zinc-800">{video.title}</figcaption>
            </figure>)}
          </div>
        </article>

        <div className="mb-6">
          <h3 className="text-2xl font-bold text-zinc-900">Un encuentro para compartir</h3>
          <p className="mt-2 text-base text-zinc-600">Conoce otro espacio de conversación y cercanía con la comunidad.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">{pictures.slice(0, 3).map((photo, index) => photoButton(photo, index))}</div>
        <details className="mt-8 rounded-2xl border border-zinc-200 bg-zinc-50 p-5 sm:p-6">
          <summary className="min-h-11 cursor-pointer flex items-center gap-2 text-base font-bold text-kotai-800"><Camera size={20} aria-hidden="true" /> Ver más momentos del encuentro <ChevronDown size={20} className="ml-auto" aria-hidden="true" /></summary>
          <p className="mt-2 text-sm text-zinc-600">Imágenes y un breve video de los preparativos de la actividad.</p>
          <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-5">{pictures.slice(3).map((photo, index) => photoButton(photo, index + 3))}</div>
          <div className="mt-6 max-w-sm">
            <h3 className="mb-3 text-base font-bold text-zinc-900">Video de los preparativos</h3>
            <video controls playsInline preload="none" poster="/images/comunidad/1ecfa94c-5c1f-4bba-bbac-9be48865c322.jpeg" className="w-full max-h-[520px] rounded-xl bg-zinc-950 object-contain" aria-label="Video breve de la mesa preparada para el encuentro comunitario">
              <source src="/videos/encuentro-comunidad.mp4" type="video/mp4" /> Tu navegador no puede reproducir este video.
            </video>
          </div>
        </details>
        <a href="/#contacto" onClick={e => { e.preventDefault(); navigate('/#contacto'); }} className="mt-8 inline-flex min-h-12 items-center rounded-xl bg-kotai-800 hover:bg-kotai-900 px-6 py-3 text-base font-bold text-white transition-colors">Conversemos sobre tu comunidad</a>
      </div>
      <ImageLightboxModal isOpen={open} onClose={() => setOpen(false)} items={pictures} currentIndex={current} onNavigate={setCurrent} />
      <ImageLightboxModal isOpen={escritoresOpen} onClose={() => setEscritoresOpen(false)} items={escritoresPictures} currentIndex={escritoresCurrent} onNavigate={setEscritoresCurrent} />
      <ImageLightboxModal isOpen={comiteOpen} onClose={() => setComiteOpen(false)} items={comitePictures} currentIndex={comiteCurrent} onNavigate={setComiteCurrent} />
      <ImageLightboxModal isOpen={activityIndex !== null} onClose={() => setActivityIndex(null)} items={activityIndex === null ? [] : communityActivities[activityIndex].photos} currentIndex={activityPhoto} onNavigate={setActivityPhoto} />
    </section>
  );
};
