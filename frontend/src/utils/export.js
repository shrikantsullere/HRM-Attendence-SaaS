import { jsPDF } from 'jspdf';
import { toPng } from 'html-to-image';

export const handleDownload = async (filename = "salary_slip.pdf", elementId = "printable-slip") => {
  const element = document.getElementById(elementId);
  if (!element) {
    alert("Nothing to download. Please open the slip first.");
    return;
  }

  try {
    // Temporarily remove scroll constraints to capture full height
    const originalMaxHeight = element.style.getPropertyValue('max-height');
    const originalOverflow = element.style.getPropertyValue('overflow');
    
    element.style.setProperty('max-height', 'none', 'important');
    element.style.setProperty('overflow', 'visible', 'important');

    const imgData = await toPng(element, {
      quality: 1,
      pixelRatio: 2,
      backgroundColor: "#ffffff",
      width: element.scrollWidth,
      height: element.scrollHeight
    });

    // Restore original styles
    if (originalMaxHeight) element.style.setProperty('max-height', originalMaxHeight);
    else element.style.removeProperty('max-height');
    
    if (originalOverflow) element.style.setProperty('overflow', originalOverflow);
    else element.style.removeProperty('overflow');
    
    // Check if jsPDF is available correctly (sometimes it's imported differently based on build tool)
    const PDFClass = jsPDF || window.jsPDF || window.jspdf?.jsPDF;
    if (!PDFClass) throw new Error("jsPDF is not loaded correctly");
    
    const pdf = new PDFClass('p', 'mm', 'a4');
    const imgProps = pdf.getImageProperties(imgData);
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
    
    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
    pdf.save(filename);
    
    alert(`${filename} has been generated and downloaded successfully!`);
  } catch (error) {
    console.error("PDF Generation Error:", error);
    alert("Failed to generate PDF. Error: " + (error.message || error));
  }
};

export const handlePrint = () => {
  window.print();
};
