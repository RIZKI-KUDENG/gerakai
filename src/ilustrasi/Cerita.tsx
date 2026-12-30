import { KerangkaCerita, type CeritaProps } from './KerangkaCerita';
import './gerak-bawaan.css';

const KOPI = (
  <>
    <path className="gagang" d="M-6-18H2Q9-18 9-8T1 4H-6" />
    <path className="gelas" d="M-36-28H-5L-8 14H-33Z" />
    <path className="kopi" d="M-33.500-16H-7.500L-9.500 11.500H-31.500Z" />
  </>
);

/** Satu ilustrasi lengkap dengan gerak bawaan: duduk mengetik sambil ngopi. */
export function Cerita({ kelas = '', tangan = KOPI, ...isi }: CeritaProps) {
  return <KerangkaCerita kelas={`bawaan ${kelas}`.trim()} tangan={tangan} {...isi} />;
}
