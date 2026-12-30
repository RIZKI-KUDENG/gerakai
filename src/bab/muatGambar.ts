import type { ComponentType } from 'react';
import type { Interaksi } from './Interaksi';
import type { Blok, GambarInteraktif } from './tipe';

type Modul<P> = { default: ComponentType<P> };

const pemuatSela = import.meta.glob<Modul<object>>('../ilustrasi/sela/*.tsx');
const pemuatInteraktif = import.meta.glob<Modul<GambarInteraktif>>(
  '../ilustrasi/interaktif/*.tsx',
);

/** Semua gambar yang disebut isi satu bab, siap dipakai. */
export type GambarBab = {
  adegan: Record<string, ComponentType<object>>;
  interaktif: Record<string, ComponentType<GambarInteraktif>>;
  Interaksi?: typeof Interaksi;
};

/** Gambar yang gagal dimuat dilewati; teks dan tombolnya tetap tampil. */
export async function muatGambar(isi: Blok[]): Promise<GambarBab> {
  const hasil: GambarBab = { adegan: {}, interaktif: {} };
  await Promise.all(
    isi.map(async (blok) => {
      try {
        if (blok.jenis === 'adegan') {
          const modul = await pemuatSela[`../ilustrasi/sela/${blok.nama}.tsx`]();
          hasil.adegan[blok.nama] = modul.default;
        } else if ('gambar' in blok) {
          hasil.Interaksi = (await import('./Interaksi')).Interaksi;
          const modul = await pemuatInteraktif[`../ilustrasi/interaktif/${blok.gambar}.tsx`]();
          hasil.interaktif[blok.gambar] = modul.default;
        }
      } catch (galat) {
        console.error(`Gambar untuk blok "${blok.jenis}" gagal dimuat.`, galat);
      }
    }),
  );
  return hasil;
}
