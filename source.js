function createIframeModal({
  buttonClasses = ['.x-button'],
  iframeId = 'embedded-modal-iframe',
  allowScroll = true,
} = {}) {
  if (!Array.isArray(buttonClasses) || buttonClasses.length === 0) {
    console.warn(
      'createIframeModal: buttonClasses should be a non-empty array'
    );
    return;
  }

  function openModal(clickedEl) {
    if (document.getElementById(iframeId)) return;

    // overlay
    const overlay = document.createElement('div');
    overlay.id = iframeId + '-overlay';
    Object.assign(overlay.style, {
      position: 'fixed',
      inset: '0',
      background: 'rgba(0,0,0,0.6)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: '999999',
      padding: '20px',
      boxSizing: 'border-box',
    });

    // wrapper (responsive)
    const frameWrapper = document.createElement('div');
    Object.assign(frameWrapper.style, {
      width: '100%',
      maxWidth: '800px',
      height: '90vh',
      maxHeight: '90vh',
      borderRadius: '10px',
      background: '#fff',
      position: 'relative',
      overflow: 'hidden',
      boxShadow: '0 0 20px rgba(0,0,0,0.5)',
      display: 'flex',
      flexDirection: 'column',
    });

    // close button
    const closeBtn = document.createElement('button');
    closeBtn.innerHTML = '×';
    Object.assign(closeBtn.style, {
      position: 'absolute',
      top: '10px',
      right: '15px',
      fontSize: '24px',
      background: 'transparent',
      border: 'none',
      color: '#333',
      cursor: 'pointer',
      zIndex: '1001',
    });
    closeBtn.addEventListener('click', closeModal);

    // iframe
    const iframe = document.createElement('iframe');
    iframe.id = iframeId;
    Object.assign(iframe.style, {
      flex: '1',
      width: '100%',
      height: '100%',
      border: '0',
      display: 'block',
    });
    iframe.src = '/out/index.html';
    iframe.setAttribute('scrolling', allowScroll ? 'yes' : 'no');
    iframe.sandbox = 'allow-scripts allow-same-origin allow-forms allow-popups';

    // append
    frameWrapper.appendChild(closeBtn);
    frameWrapper.appendChild(iframe);
    overlay.appendChild(frameWrapper);
    document.body.appendChild(overlay);

    // close on outside click
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeModal();
    });

    // esc key
    window.addEventListener('keydown', onEsc);
  }

  function closeModal() {
    const ov = document.getElementById(iframeId + '-overlay');
    if (ov) ov.remove();
    window.removeEventListener('keydown', onEsc);
  }

  function onEsc(e) {
    if (e.key === 'Escape') closeModal();
  }

  // attach click listeners
  const attachToButtons = () => {
    buttonClasses.forEach((sel) => {
      const selector = sel.startsWith('.') ? sel : '.' + sel;
      document.querySelectorAll(selector).forEach((btn) => {
        if (!btn.dataset._modalBound) {
          btn.addEventListener('click', (e) => {
            e.preventDefault();
            openModal(btn);
          });
          btn.dataset._modalBound = '1';
        }
      });
    });
  };

  attachToButtons();

  // observe dynamically added buttons
  const observer = new MutationObserver(attachToButtons);
  observer.observe(document.body, { childList: true, subtree: true });
}

// auto-init
document.addEventListener('DOMContentLoaded', () => {
  createIframeModal({
    buttonClasses: ['.x-button', '.buy-btn'], // your buttons
    allowScroll: true,
  });
});
