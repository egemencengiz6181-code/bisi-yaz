import { motion } from 'framer-motion'
import { Container, SectionHeader } from './UI'
import { useLang } from '../LangContext'

/* 800px WebP copies of the originals in public/galeri/ */
const images = [
  { id: 1,  src: '/galeri/opt/2.webp', alt: { en: 'Teachers presenting to parents', tr: 'Velilere sunum yapan öğretmenler' } },
  { id: 2,  src: '/galeri/opt/3.webp', alt: { en: 'Children counting with paper pizza slices', tr: 'Kâğıt pizza dilimleriyle sayı etkinliği yapan çocuklar' } },
  { id: 3,  src: '/galeri/opt/5.webp', alt: { en: 'Students watching an English theatre show', tr: 'İngilizce tiyatro gösterisi izleyen öğrenciler' } },
  { id: 4,  src: '/galeri/opt/7.webp', alt: { en: 'Children colouring together on the floor', tr: 'Yerde birlikte boyama yapan çocuklar' } },
  { id: 5,  src: '/galeri/opt/8.webp', alt: { en: 'Two children reading picture books', tr: 'Resimli kitap okuyan iki çocuk' } },
  { id: 6,  src: '/galeri/opt/9.webp', alt: { en: 'Families and staff at a campus reception', tr: 'Kampüs davetinde veliler ve okul ekibi' } },
  { id: 7,  src: '/galeri/opt/11.webp', alt: { en: 'Child doing a puzzle with building blocks', tr: 'Yapboz ve bloklarla oynayan çocuk' } },
  { id: 8,  src: '/galeri/opt/12.webp', alt: { en: 'Students looking at model aircraft in a museum', tr: 'Müzede maket uçakları inceleyen öğrenciler' } },
  { id: 9,  src: '/galeri/opt/13.webp', alt: { en: 'Children choosing books from the library shelf', tr: 'Kütüphane rafından kitap seçen çocuklar' } },
  { id: 10, src: '/galeri/opt/14.webp', alt: { en: 'Family meeting with a teacher', tr: 'Öğretmenle görüşen aile' } },
  { id: 11, src: '/galeri/opt/28.webp', alt: { en: 'Student holding a certificate with a teacher', tr: 'Öğretmeniyle sertifikasını gösteren öğrenci' } },
  { id: 12, src: '/galeri/opt/20250901_103835.webp', alt: { en: 'The British School Istanbul welcome desk', tr: 'The British School Istanbul karşılama masası' } },
  { id: 13, src: '/galeri/opt/20250901_110016.webp', alt: { en: 'Families collecting welcome packs', tr: 'Karşılama dosyalarını alan aileler' } },
  { id: 14, src: '/galeri/opt/20251103_113450.webp', alt: { en: 'Students in front of a fire engine', tr: 'İtfaiye aracının önünde öğrenciler' } },
  { id: 15, src: '/galeri/opt/20251104_111341.webp', alt: { en: 'School trip to the fire station', tr: 'İtfaiye istasyonu gezisi' } },
  { id: 16, src: '/galeri/opt/20251104_113557.webp', alt: { en: 'Child holding a fire hose with a firefighter', tr: 'İtfaiyeciyle yangın hortumu tutan çocuk' } },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07 } },
}

const itemVariants = {
  hidden: { opacity: 0, scale: 0.93, y: 16 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
}

export default function Gallery() {
  const { t, lang } = useLang()
  const gal = t.gallery

  return (
    <section id="galeri" className="py-20 md:py-28 bg-[#FAFAF8] w-full">
      <Container>
        <SectionHeader
          badge={gal.badge}
          title={gal.title}
          description={gal.description}
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4"
        >
          {images.map((img) => (
            <motion.div
              key={img.id}
              variants={itemVariants}
              className="relative group rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 aspect-[4/3] cursor-pointer"
            >
              <img
                src={img.src}
                alt={img.alt[lang]}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
              />
              {/* Hover brightness overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#233256]/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  )
}
