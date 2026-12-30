import type { ComponentType } from 'react';
import type { PropsKendali } from './Interaksi';
import type { Blok, BlokInteraksi, GambarInteraktif } from './tipe';

type Modul<P> = { default: ComponentType<P> };

const pemuatSela = import.meta.glob<Modul<object>>('../ilustrasi/sela/*.tsx');
const pemuatInteraktif = import.meta.glob<Modul<GambarInteraktif>>(
  '../ilustrasi/interaktif/*.tsx',
);

type Kendali = Modul<PropsKendali<BlokInteraksi['jenis']>>;

/** Kendali yang punya berkas sendiri, dinamai menurut jenis bloknya. Sisanya ada di Interaksi.tsx. */
const pemuatKendali = import.meta.glob<Kendali>('./interaksi/*.tsx');
const kendaliBawaan = () => import('./Interaksi') as Promise<unknown> as Promise<Kendali>;

/** Semua gambar yang disebut isi satu bab, siap dipakai. */
export type GambarBab = {
  adegan: Record<string, ComponentType<object>>;
  interaktif: Record<string, ComponentType<GambarInteraktif>>;
  /** Kendali tiap jenis interaksi yang dipakai bab ini. */
  kendali: Record<string, Kendali['default']>;
};

/** Gambar yang gagal dimuat dilewati; teks dan tombolnya tetap tampil. */
export async function muatGambar(isi: Blok[]): Promise<GambarBab> {
  const hasil: GambarBab = { adegan: {}, interaktif: {}, kendali: {} };
  await Promise.all(
    isi.map(async (blok) => {
      try {
        if (blok.jenis === 'adegan') {
          const modul = await pemuatSela[`../ilustrasi/sela/${blok.nama}.tsx`]();
          hasil.adegan[blok.nama] = modul.default;
        } else if ('gambar' in blok) {
          const muatKendali = pemuatKendali[`./interaksi/${blok.jenis}.tsx`] ?? kendaliBawaan;
          hasil.kendali[blok.jenis] = (await muatKendali()).default;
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
