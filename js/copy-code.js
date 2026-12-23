/* ============================================================
   Inject "Copy" button (SVG) on every .code-block
   ============================================================ */
const CopyCode = {
  inject(root = document) {
    root.querySelectorAll('.code-block').forEach((block) => {
      if (block.querySelector('.copy-btn')) return;
      const codeText = block.textContent.trim();
      block.style.position = 'relative';
      const btn = document.createElement('button');
      btn.className = 'copy-btn';
      btn.innerHTML = Icon.svg('copy', 13) + '<span>Copy</span>';
      btn.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(codeText);
          btn.classList.add('copied');
          btn.innerHTML = Icon.svg('check', 13) + '<span>Copied</span>';
          setTimeout(() => {
            btn.classList.remove('copied');
            btn.innerHTML = Icon.svg('copy', 13) + '<span>Copy</span>';
          }, 1500);
        } catch {
          btn.innerHTML = Icon.svg('alert', 13) + '<span>Failed</span>';
        }
      });
      block.appendChild(btn);
    });
  },
};
