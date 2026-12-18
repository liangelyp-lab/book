import React, { useEffect, useRef, useState } from 'react';

function slugifyAlbumTitle(title: string): string {
  const normalized = title
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return normalized || 'mi-album';
}

interface ShareModalProps {
  isOpen: boolean;
  albumTitle: string;
  trackName: string;
  onClose: () => void;
}

export const ShareModal: React.FC<ShareModalProps> = ({
  isOpen,
  albumTitle,
  trackName,
  onClose,
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [copied, setCopied] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const shareUrl = `https://albumvivo.app/recuerdo/${slugifyAlbumTitle(albumTitle)}-2026`;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) {
      setFeedback(null);
      setCopied(false);
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) {
      onClose();
    }
  };

  const handleCopyLink = () => {
    if (inputRef.current) {
      inputRef.current.select();
    }
    if (navigator.clipboard) {
      navigator.clipboard.writeText(shareUrl).catch(() => {});
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const handleSocialAction = (channel: string) => {
    const message = `Te comparto mi álbum "${albumTitle}" con "${trackName}": ${shareUrl}`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(message).catch(() => {});
    }
    setFeedback(`Vista previa para ${channel} lista y copiada con tu canción de fondo.`);
  };

  return (
    <dialog
      ref={dialogRef}
      id="share-modal"
      aria-labelledby="share-modal-title"
      aria-describedby="share-modal-desc"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={handleBackdropClick}
      className="m-auto rounded-lg bg-dark-surface-container border border-dark-outline-variant text-dark-on-surface p-gutter-lg max-w-lg w-[calc(100%-2rem)] shadow-2xl backdrop:bg-dark-scrim/75"
    >
      <header className="flex items-start justify-between gap-gutter-md mb-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <h2 id="share-modal-title" className="font-headline text-headline-md text-dark-on-surface">
            Enviar o publicar álbum
          </h2>
          <p id="share-modal-desc" className="font-body text-body-md text-dark-on-surface-variant">
            Comparte tus recuerdos con música de fondo incluida.
          </p>
        </div>
        <button
          id="close-share-modal-btn"
          type="button"
          onClick={onClose}
          aria-label="Cerrar ventana"
          className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-dark-surface-container-high text-dark-on-surface hover:bg-dark-surface-bright cursor-pointer shrink-0"
        >
          <span className="material-symbols-outlined text-[20px]">close</span>
        </button>
      </header>

      <div className="flex flex-col gap-gutter-md mb-gutter-lg">
        {/* Send to Loved Ones */}
        <div className="rounded-md bg-dark-surface-container-low border border-dark-outline-variant p-gutter-md flex flex-col gap-gutter-sm">
          <div className="flex items-center gap-gutter-sm">
            <span className="material-symbols-outlined text-[20px] text-dark-secondary" aria-hidden="true">
              favorite
            </span>
            <h3 className="font-title text-title-md text-dark-on-surface">Enviar a seres queridos</h3>
          </div>
          <div className="flex items-center gap-gutter-sm">
            <input
              ref={inputRef}
              id="share-link-input"
              type="text"
              readOnly
              value={shareUrl}
              aria-label="Enlace privado del álbum"
              className="flex-1 min-w-0 rounded-md bg-dark-surface-container-highest border border-dark-outline-variant px-gutter-sm py-gutter-xs font-mono text-mono-sm text-dark-on-surface focus:outline-none focus:ring-1 focus:ring-dark-secondary"
            />
            <button
              id="copy-link-btn"
              type="button"
              onClick={handleCopyLink}
              className="px-gutter-md py-gutter-xs rounded-full bg-light-primary-container text-light-on-primary font-label text-label-sm hover:bg-light-primary shrink-0 cursor-pointer whitespace-nowrap"
            >
              <span id="copy-link-label">{copied ? '¡Copiado!' : 'Copiar enlace'}</span>
            </button>
          </div>
          <div className="grid grid-cols-2 gap-gutter-sm pt-gutter-xs">
            <button
              type="button"
              onClick={() => handleSocialAction('WhatsApp')}
              className="social-action-btn inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full bg-dark-surface-container-high text-dark-on-surface border border-dark-outline-variant hover:bg-dark-surface-bright cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px] text-dark-secondary" aria-hidden="true">
                chat
              </span>
              <span className="font-label text-label-sm">WhatsApp</span>
            </button>
            <button
              type="button"
              onClick={() => handleSocialAction('Correo electrónico')}
              className="social-action-btn inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full bg-dark-surface-container-high text-dark-on-surface border border-dark-outline-variant hover:bg-dark-surface-bright cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px] text-dark-secondary" aria-hidden="true">
                mail
              </span>
              <span className="font-label text-label-sm">Correo electrónico</span>
            </button>
          </div>
        </div>

        {/* Publish to Social Media */}
        <div className="rounded-md bg-dark-surface-container-low border border-dark-outline-variant p-gutter-md flex flex-col gap-gutter-sm">
          <div className="flex items-center gap-gutter-sm">
            <span className="material-symbols-outlined text-[20px] text-dark-secondary" aria-hidden="true">
              public
            </span>
            <h3 className="font-title text-title-md text-dark-on-surface">Publicar en redes sociales</h3>
          </div>
          <div className="grid grid-cols-3 gap-gutter-sm">
            <button
              type="button"
              onClick={() => handleSocialAction('Instagram')}
              className="social-action-btn flex flex-col items-center gap-gutter-xs p-gutter-sm rounded-md bg-dark-surface-container-high border border-dark-outline-variant hover:border-dark-secondary cursor-pointer"
            >
              <span className="material-symbols-outlined text-[22px] text-dark-secondary" aria-hidden="true">
                photo_camera
              </span>
              <span className="font-label text-label-sm">Instagram</span>
            </button>
            <button
              type="button"
              onClick={() => handleSocialAction('Facebook')}
              className="social-action-btn flex flex-col items-center gap-gutter-xs p-gutter-sm rounded-md bg-dark-surface-container-high border border-dark-outline-variant hover:border-dark-secondary cursor-pointer"
            >
              <span className="material-symbols-outlined text-[22px] text-dark-secondary" aria-hidden="true">
                thumb_up
              </span>
              <span className="font-label text-label-sm">Facebook</span>
            </button>
            <button
              type="button"
              onClick={() => handleSocialAction('TikTok')}
              className="social-action-btn flex flex-col items-center gap-gutter-xs p-gutter-sm rounded-md bg-dark-surface-container-high border border-dark-outline-variant hover:border-dark-secondary cursor-pointer"
            >
              <span className="material-symbols-outlined text-[22px] text-dark-secondary" aria-hidden="true">
                movie
              </span>
              <span className="font-label text-label-sm">TikTok</span>
            </button>
          </div>
        </div>

        {feedback && (
          <p id="share-feedback" className="font-label text-label-sm text-dark-secondary text-center">
            {feedback}
          </p>
        )}
      </div>

      <footer className="flex items-center justify-end gap-gutter-sm">
        <button
          id="done-share-modal-btn"
          type="button"
          onClick={onClose}
          className="px-gutter-lg py-gutter-sm rounded-full bg-dark-surface-container-high text-dark-on-surface font-label text-label-lg hover:bg-dark-surface-bright cursor-pointer"
        >
          <span>Listo</span>
        </button>
      </footer>
    </dialog>
  );
};
