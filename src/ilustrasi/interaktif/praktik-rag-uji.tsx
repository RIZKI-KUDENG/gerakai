import type { GambarInteraktif } from '../../bab/tipe';
import { tulisan } from '../huruf';
import { Muncul } from '../potongan';
import '../tokoh.css';

/** Pertanyaan yang dijawab menyorot baris di panduan; yang tak ada menghasilkan kertas kosong. */
export default function UjiSumber({ aktif, label }: GambarInteraktif) {
  const ada = aktif[0];
  return (
    <svg className="panggung kanvas interaktif" viewBox="0 0 680 440" role="img" aria-label={label}>
      <path className="dinding" d="M0 0H680V388H0Z" />
      <path className="tanah" d="M0 388H680V440H0Z" />
      {/* Buku panduan terbuka. Baris waktunya hanya cocok untuk pertanyaan yang dibahas. */}
      <path className="surat kayu" d="M64 192Q198 154 330 194V352Q194 314 64 350ZM330 194Q464 154 598 192V350Q464 314 330 352Z" />
      <path className="surat" d="M78 204Q202 176 318 208V332Q196 300 78 330ZM342 208Q458 176 584 204V330Q464 300 342 332Z" />
      <path className="ikon" d="M98 234H284M98 256H284M98 278H250M360 234H558M360 256H540M360 278H550" />
      <Muncul saat={ada}>
        <path className="surat aksen" d="M354 290H566V322H354Z" />
        <path className="ikon putih" d="M372 306H488" />
      </Muncul>
      {/* Jawaban kuning: kutipan dan nomor halaman, atau pengakuan tanpa kutipan. */}
      <path className="kertas" d="M198 38H482V154H198Z" />
      <Muncul saat={ada}>
        <path className="ikon sedang" transform="translate(230 84) scale(.34)" d={tulisan('21.00', -44)} />
        <path className="ikon" d="M230 110H438" />
        <path className="ikon" transform="translate(350 138) scale(.44)" d={tulisan('hlm 2', -42)} />
        <path className="rute" d="M342 154V184Q342 208 354 244" />
      </Muncul>
      <Muncul saat={!ada}>
        <path className="ikon" d="M232 84H448M232 110H418" />
        <path className="ikon tipis" d="M332 128a20 20 0 1 0 40 0a20 20 0 1 0-40 0M352 116V130L362 136" />
      </Muncul>
    </svg>
  );
}
