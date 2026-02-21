import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

export const generatePdf = () => {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.width;
  const margin = 20;
  const contentWidth = pageWidth - margin * 2;

  // Title
  doc.setFontSize(22);
  doc.setFont('helvetica', 'bold');
  doc.text('SMART FLUID HYDRAULIC TRADING LLC', margin, 20);

  // Subtitle
  doc.setFontSize(16);
  doc.setFont('helvetica', 'bold');
  doc.text('Quick Connect Couplers – Product Catalog', margin, 35);

  // Introduction
  doc.setFontSize(12);
  doc.setFont('helvetica', 'normal');
  const introText = `Quick connect couplers are fittings designed for changing out lines quickly and easily. They are made to be connected and disconnected without the use of tools or losing product. This eliminates the need to close valves, purge for trapped gases, or bleed the system.`;
  
  const splitIntro = doc.splitTextToSize(introText, contentWidth);
  doc.text(splitIntro, margin, 50);

  // Available Types Section
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text('Available Types:', margin, 75);

  const tableData = [
    ["Steel Couplers", "Carbon Steel", "Standard / High Pressure", "Hydraulic Systems"],
    ["Stainless Steel Couplers", "SS 304 / SS 316", "Corrosion Resistant", "Marine & Oil & Gas"],
    ["Brass Couplers", "Brass Alloy", "Medium Pressure", "Industrial Equipment"],
    ["High-Pressure Series", "Alloy Steel", "Up to 20,000 PSI", "Heavy Industrial & Rig Systems"],
  ];

  autoTable(doc, {
    startY: 80,
    head: [['Type', 'Material', 'Pressure Rating', 'Applications']],
    body: tableData,
    theme: 'grid',
    headStyles: { fillColor: [100, 100, 100], textColor: [255, 255, 255] },
    styles: { fontSize: 10, cellPadding: 3 },
    margin: { left: margin, right: margin },
  });

  // Key Features Section
  // @ts-ignore - autoTable adds lastAutoTable property
  let finalY = doc.lastAutoTable.finalY + 15;
  
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text('Key Features:', margin, finalY);

  const features = [
    "Tool-free connection & disconnection",
    "No fluid loss during operation",
    "Leak-proof sealing design",
    "High-pressure rated options available",
    "Available with dust caps & plugs",
    "Suitable for Oil & Gas, Marine, Construction & Industrial sectors"
  ];

  doc.setFontSize(12);
  doc.setFont('helvetica', 'normal');
  
  features.forEach((feature, index) => {
    doc.text(`• ${feature}`, margin + 5, finalY + 10 + (index * 7));
  });

  // Contact Information
  finalY = finalY + 10 + (features.length * 7) + 15;
  
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text('Contact Information:', margin, finalY);

  doc.setFontSize(12);
  doc.setFont('helvetica', 'normal');
  doc.text('Smart Fluid Hydraulic Trading LLC', margin, finalY + 10);
  doc.text('Dubai, United Arab Emirates', margin, finalY + 17);
  doc.text('Email: smartfluidhydraulic@gmail.com', margin, finalY + 24);
  doc.text('Phone: +971 50 372 3699 | +971 55 805 7163', margin, finalY + 31);

  // Save the PDF
  doc.save('Quick_Connect_Couplers_Catalog.pdf');
};
