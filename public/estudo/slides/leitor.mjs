const accessMessage = document.getElementById('access-message');
const library = document.getElementById('slides-library');
const selector = document.getElementById('slide-deck');
const openButton = document.getElementById('slide-open');
const status = document.getElementById('slide-status');
const reader = document.getElementById('slide-reader');
const title = document.getElementById('reader-title');
const download = document.getElementById('slide-download');
const previous = document.getElementById('slide-prev');
const next = document.getElementById('slide-next');
const pageField = document.getElementById('slide-page');
const total = document.getElementById('slide-total');
const zoom = document.getElementById('slide-zoom');
const frame = document.getElementById('slide-frame');
const canvas = document.getElementById('slide-canvas');
const controls = document.getElementById('reader-controls');
const zoomTip = document.getElementById('zoom-tip');
let openPdf;
let loadingTask;
let renderTask;
let localPdfUrl;
let desiredPage = 1;
let requestNumber = 0;
let pdfJs;

async function getReader() {
  if (pdfJs) return pdfJs;
  const libraryUrl = new URL('./vendor/pdf.min.mjs', import.meta.url).href;
  const module = await import(libraryUrl);
  module.GlobalWorkerOptions.workerSrc = new URL('./vendor/pdf.worker.min.mjs', import.meta.url).href;
  pdfJs = module;
  return module;
}

function decodeKey(encoded) {
  const base64 = encoded.replaceAll('-', '+').replaceAll('_', '/') + '=';
  return Uint8Array.from(atob(base64), char => char.charCodeAt(0));
}

async function decryptDeck(deck, key) {
  const response = await fetch('./decks/' + deck.id + '.bin');
  if (!response.ok) throw new Error('download');
  const bytes = new Uint8Array(await response.arrayBuffer());
  return crypto.subtle.decrypt({
    name: 'AES-GCM',
    iv: bytes.subarray(0, 12),
    additionalData: new TextEncoder().encode(deck.id)
  }, key, bytes.subarray(12));
}

async function drawPage(number) {
  if (!openPdf) return;
  const token = ++requestNumber;
  const pdf = openPdf;
  desiredPage = Math.min(pdf.numPages, Math.max(1, number));
  pageField.value = desiredPage;
  previous.disabled = desiredPage === 1;
  next.disabled = desiredPage === pdf.numPages;
  if (renderTask) {
    renderTask.cancel();
    await renderTask.promise.catch(() => {});
  }
  if (token !== requestNumber || pdf !== openPdf) return;
  const page = await pdf.getPage(desiredPage);
  if (token !== requestNumber || pdf !== openPdf) return;
  const natural = page.getViewport({scale: 1});
  const maxWidth = frame.classList.contains('expanded') ? 1850 : 1400;
  const viewport = page.getViewport({scale: maxWidth / natural.width});
  canvas.width = Math.round(viewport.width);
  canvas.height = Math.round(viewport.height);
  canvas.setAttribute('aria-label', 'Página ' + desiredPage + ' de ' + pdf.numPages + ' dos slides');
  const task = page.render({canvas, viewport});
  renderTask = task;
  try {
    await task.promise;
  } catch (error) {
    if (error.name !== 'RenderingCancelledException') throw error;
  } finally {
    if (renderTask === task) renderTask = undefined;
  }
}

function showPage(number) {
  drawPage(number).catch(() => {
    status.textContent = 'Não foi possível desenhar esta página. O PDF continua disponível para salvar.';
  });
}

async function openDeck(deck, key) {
  openButton.disabled = true;
  selector.disabled = true;
  status.textContent = 'Preparando ' + deck.title + '…';
  reader.hidden = true;
  requestNumber++;
  if (localPdfUrl) URL.revokeObjectURL(localPdfUrl);
  localPdfUrl = undefined;
  try {
    if (renderTask) {
      renderTask.cancel();
      await renderTask.promise.catch(() => {});
    }
    openPdf = undefined;
    if (loadingTask) await loadingTask.destroy();
    loadingTask = undefined;
    const buffer = await decryptDeck(deck, key);
    const data = new Uint8Array(buffer);
    localPdfUrl = URL.createObjectURL(new Blob([data], {type: 'application/pdf'}));
    download.href = localPdfUrl;
    download.download = 'EGMN610-' + deck.id + '.pdf';
    const pdf = await getReader();
    loadingTask = pdf.getDocument({
      data,
      isEvalSupported: false,
      useWasm: false,
      useSystemFonts: true,
      standardFontDataUrl: new URL('./vendor/standard_fonts/', import.meta.url).href
    });
    openPdf = await loadingTask.promise;
    title.textContent = deck.title;
    pageField.max = openPdf.numPages;
    total.textContent = 'de ' + openPdf.numPages;
    frame.classList.remove('expanded');
    zoom.setAttribute('aria-pressed', 'false');
    zoom.textContent = 'Ampliar';
    controls.hidden = false;
    zoomTip.hidden = false;
    frame.hidden = false;
    reader.hidden = false;
    await drawPage(1);
    title.focus();
    status.textContent = '';
  } catch (error) {
    status.textContent = error.name === 'OperationError'
      ? 'O acesso não corresponde a estes slides. Abra o seu link pessoal novamente.'
      : 'O leitor não conseguiu abrir a aula. Tente novamente.';
    if (localPdfUrl) {
      reader.hidden = false;
      controls.hidden = true;
      zoomTip.hidden = true;
      frame.hidden = true;
      title.textContent = deck.title;
      status.textContent = 'O PDF pode ser salvo e aberto no leitor do seu aparelho.';
    }
  } finally {
    openButton.disabled = false;
    selector.disabled = false;
  }
}

async function initialize() {
  if (!slideAccessKey) {
    accessMessage.textContent = 'Abra o seu link pessoal para acessar os PDFs.';
    return;
  }
  const response = await fetch('./manifest.json');
  if (!response.ok) throw new Error('manifest');
  const decks = await response.json();
  const key = await crypto.subtle.importKey('raw', decodeKey(slideAccessKey), 'AES-GCM', false, ['decrypt']);
  for (const deck of decks) {
    const option = new Option(deck.title + ' · ' + deck.pages + ' págs.', deck.id);
    selector.add(option);
  }
  selector.value = decks.some(deck => deck.id === 'cap03') ? 'cap03' : decks[0].id;
  openButton.addEventListener('click', () => {
    const deck = decks.find(item => item.id === selector.value);
    if (deck) openDeck(deck, key);
  });
  previous.addEventListener('click', () => showPage(desiredPage - 1));
  next.addEventListener('click', () => showPage(desiredPage + 1));
  pageField.addEventListener('change', () => {
    const value = pageField.valueAsNumber;
    showPage(Number.isInteger(value) ? value : desiredPage);
  });
  zoom.addEventListener('click', () => {
    const enlarged = frame.classList.toggle('expanded');
    zoom.setAttribute('aria-pressed', String(enlarged));
    zoom.textContent = enlarged ? 'Ajustar à tela' : 'Ampliar';
    showPage(desiredPage);
  });
  accessMessage.hidden = true;
  library.hidden = false;
}

initialize().catch(() => {
  accessMessage.textContent = 'Não foi possível carregar a lista de slides. Reabra o link para tentar de novo.';
});
