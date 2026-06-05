import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

export const generatePDF = async (printableElement, fileName = 'invoice.pdf') => {
  try {
    const { jsPDF: PDF } = window.jspdf || { jsPDF };
    
    // Show loading state
    const fullCanvas = await html2canvas(printableElement, {
      scale: 2,
      useCORS: true,
      allowTaint: true,
      backgroundColor: '#ffffff',
      foreignObjectRendering: false,
      windowWidth: printableElement.scrollWidth,
      scrollX: 0,
      scrollY: -window.scrollY,
      logging: false,
    });

    const pdf = new jsPDF('p', 'mm', 'a4');
    const pdfW = pdf.internal.pageSize.getWidth();
    const pdfH = pdf.internal.pageSize.getHeight();
    
    const mTop = 10, mBottom = 10, mLeft = 10, mRight = 10;
    const contentW = pdfW - mLeft - mRight;
    const pageContentH = pdfH - mTop - mBottom;
    
    const canvasW = fullCanvas.width;
    const canvasH = fullCanvas.height;
    const mmPerPx = contentW / canvasW;
    const pxPerPage = Math.floor(pageContentH / mmPerPx);

    // ─────────────────────────────────────────────────────────────
    // EXACT SLICING LOGIC - PRESERVED FROM ORIGINAL
    // ─────────────────────────────────────────────────────────────
    
    function rowHasContent(ctx, y, width) {
      const data = ctx.getImageData(0, y, width, 1).data;
      for (let i = 0; i < data.length; i += 4) {
        if (data[i] < 240 || data[i + 1] < 240 || data[i + 2] < 240) return true;
      }
      return false;
    }

    function findSafeCutPoint(ctx, idealY, width, searchRange) {
      for (let y = idealY; y > Math.max(0, idealY - searchRange); y--) {
        if (!rowHasContent(ctx, y, width)) {
          let blankStart = y;
          while (blankStart > Math.max(0, idealY - searchRange) && !rowHasContent(ctx, blankStart - 1, width)) {
            blankStart--;
          }
          return Math.floor((blankStart + y) / 2);
        }
      }
      return idealY;
    }

    const canvasCtx = fullCanvas.getContext('2d');
    const searchRange = Math.floor(pxPerPage * 0.15);
    let srcY = 0;
    let pageNum = 0;

    while (srcY < canvasH - 30) {
      if (pageNum > 0) pdf.addPage();
      
      const idealCutY = srcY + pxPerPage;
      const actualCutY = (idealCutY >= canvasH) ? canvasH : findSafeCutPoint(canvasCtx, idealCutY, canvasW, searchRange);
      const slicePx = actualCutY - srcY;
      const sliceMm = slicePx * mmPerPx;
      
      const sliceCanvas = document.createElement('canvas');
      sliceCanvas.width = canvasW;
      sliceCanvas.height = slicePx;
      
      const ctx = sliceCanvas.getContext('2d');
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvasW, slicePx);
      ctx.drawImage(fullCanvas, 0, srcY, canvasW, slicePx, 0, 0, canvasW, slicePx);
      
      pdf.addImage(sliceCanvas.toDataURL('image/jpeg', 0.95), 'JPEG', mLeft, mTop, contentW, sliceMm);
      
      srcY = actualCutY;
      pageNum++;
    }
    // ─────────────────────────────────────────────────────────────
    // END OF EXACT SLICING LOGIC
    // ─────────────────────────────────────────────────────────────

    return pdf;
  } catch (error) {
    console.error('PDF Generation Error:', error);
    throw new Error('Failed to generate PDF: ' + error.message);
  }
};

export const downloadPDF = (pdf, fileName) => {
  pdf.save(fileName);
};

export const getPDFBlob = async (pdf) => {
  return pdf.output('blob');
};
