import { ArrowUpRight, MessageSquare } from 'lucide-react';
import {
  AUTHOR_HANDLE,
  AUTHOR_NAME,
  FOOTNOTES,
  GITHUB_ISSUES_URL,
  GITHUB_PROFILE_URL,
  GITHUB_REPO_URL,
  SOURCE_URL,
} from '../data/tutorialContent';

export function Footer() {
  return (
    <footer id="catatan-kaki" className="site-footer">
      <div className="footer-inner">
        <section className="footnotes-block" aria-labelledby="footnotes-heading">
          <h2 id="footnotes-heading" className="footnotes-title">
            Catatan Kaki
          </h2>
          <ol className="footnotes-list">
            {FOOTNOTES.map((note) => (
              <li key={note.id}>{note.text}</li>
            ))}
            <li>
              Beberapa rujukan yang dipakai dalam panduan ini:{' '}
              <a
                href="https://www.popandstrange.com/popfolio/brilliant-org"
                target="_blank"
                rel="noreferrer"
              >
                animasi Brilliant.org
              </a>
              ,{' '}
              <a href="https://benji.org/family-values" target="_blank" rel="noreferrer">
                Family Values oleh Benji Taylor
              </a>
              , serta{' '}
              <a
                href="https://blog.duolingo.com/shape-language-duolingos-art-style/"
                target="_blank"
                rel="noreferrer"
              >
                bahasa bentuk (shape language) Duolingo
              </a>
              .
            </li>
          </ol>
        </section>

        <div className="footer-grid">
          <div className="feedback-panel">
            <h3>Punya Ide atau Masukan?</h3>
            <p>
              Masukan selalu membantu! Bagian mana yang sudah jelas, atau adakah konsep animasi yang menurutmu layak diberi ilustrasi tambahan?
            </p>
            <a
              href={GITHUB_ISSUES_URL}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary"
            >
              <MessageSquare size={15} aria-hidden="true" />
              <span>Kirim Masukan di GitHub Issues</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>

          <div className="colophon-card">
            <span className="watermark-badge">Adaptasi &amp; Desain Orisinal</span>
            <p className="colophon-author">Oleh {AUTHOR_NAME}</p>
            <div className="colophon-links">
              <a
                href={GITHUB_PROFILE_URL}
                target="_blank"
                rel="noreferrer"
                className="btn btn-sm"
              >
                <span>Profil GitHub ({AUTHOR_HANDLE})</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
              <a
                href={GITHUB_REPO_URL}
                target="_blank"
                rel="noreferrer"
                className="btn btn-sm btn-subtle"
              >
                <span>Kode Sumber</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            </div>
            <p className="colophon-source">
              Seluruh materi diadaptasi ke bahasa Indonesia dari panduan referensi{' '}
              <a href={SOURCE_URL} target="_blank" rel="noreferrer">
                Animating with AI — Agenti-quette
              </a>{' '}
              karya Caleb Wu, dengan identitas visual, maskot (Kinet), dan demonstrasi interaktif baru.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
