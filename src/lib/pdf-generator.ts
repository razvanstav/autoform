import { PDFDocument, rgb, StandardFonts } from 'pdf-lib';
import fs from 'fs';
import path from 'path';
import { FormTemplate } from './types';

// Helper to sanitize diacritics for Standard 14 Fonts (Helvetica/Times)
export function sanitizeTextForPdf(text: string | undefined | null): string {
  if (!text) return '';
  return String(text)
    .replace(/ă/g, 'a')
    .replace(/Ă/g, 'A')
    .replace(/â/g, 'a')
    .replace(/Â/g, 'A')
    .replace(/î/g, 'i')
    .replace(/Î/g, 'I')
    .replace(/ș/g, 's')
    .replace(/Ș/g, 'S')
    .replace(/ş/g, 's')
    .replace(/Ş/g, 'S')
    .replace(/ț/g, 't')
    .replace(/Ț/g, 'T')
    .replace(/ţ/g, 't')
    .replace(/Ţ/g, 'T')
    .replace(/„/g, '"')
    .replace(/”/g, '"')
    .replace(/«/g, '"')
    .replace(/»/g, '"')
    .replace(/–/g, '-')
    .replace(/—/g, '-');
}

export interface PdfGenerationData {
  template: FormTemplate;
  formData: Record<string, any>;
  locationName?: string;
  generatedDate?: string;
}

/**
 * Checks for custom template PDF in `templates/<slug>.pdf` or `templates/<id>.pdf`
 * If found, fills form fields or overlays data.
 * If not found, generates a clean, 100% official standard A4 administrative layout without any website branding.
 */
export async function generateOfficialPdf(data: PdfGenerationData): Promise<Uint8Array> {
  const { template, formData } = data;
  const currentDate = data.generatedDate || new Date().toLocaleDateString('ro-RO');

  // 1. Check if user placed a custom template PDF in templates/ folder
  const templatesDir = path.join(process.cwd(), 'templates');
  const possiblePaths = [
    path.join(templatesDir, `${template.slug}.pdf`),
    path.join(templatesDir, `${template.id}.pdf`),
    path.join(templatesDir, `${template.pdfTemplate}.pdf`),
  ];

  for (const templatePath of possiblePaths) {
    if (fs.existsSync(templatePath)) {
      try {
        const templateBytes = fs.readFileSync(templatePath);
        const pdfDoc = await PDFDocument.load(templateBytes);
        const form = pdfDoc.getForm();

        // Auto-fill all matching AcroForm fields
        const allFields: Record<string, any> = {
          ...formData,
          data_curenta: currentDate,
          data: currentDate,
          nume_complet: `${formData.nume || ''} ${formData.prenume || ''}`.trim(),
        };

        const formFields = form.getFields();
        for (const f of formFields) {
          const fieldName = f.getName();
          if (allFields[fieldName] !== undefined) {
            try {
              const textField = form.getTextField(fieldName);
              textField.setText(sanitizeTextForPdf(String(allFields[fieldName])));
            } catch {
              // Might not be a text field (e.g. checkbox/dropdown)
            }
          }
        }

        // Return the filled template PDF
        return await pdfDoc.save();
      } catch (err) {
        console.warn(`Could not fill template ${templatePath}, falling back to default layout generator:`, err);
      }
    }
  }

  // 2. Default Clean Official Romanian Administrative Layout (No website links/branding)
  const pdfDoc = await PDFDocument.create();
  const page = pdfDoc.addPage([595.28, 841.89]); // Standard A4 in points
  const { width, height } = page.getSize();

  const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const fontItalic = await pdfDoc.embedFont(StandardFonts.HelveticaOblique);

  const marginX = 50;
  let currentY = height - 50;

  // Colors (Clean Official Monochrome / Dark Slate)
  const black = rgb(0.08, 0.08, 0.08);
  const darkGray = rgb(0.25, 0.25, 0.25);
  const lightGray = rgb(0.75, 0.75, 0.75);

  // 1. Clean Administrative Header (No website references)
  page.drawText(sanitizeTextForPdf('ROMANIA'), {
    x: marginX,
    y: currentY,
    size: 10,
    font: fontBold,
    color: black,
  });
  currentY -= 14;

  page.drawText(sanitizeTextForPdf('JUDETUL TELEORMAN - COMUNA PERETU'), {
    x: marginX,
    y: currentY,
    size: 9.5,
    font: fontBold,
    color: darkGray,
  });
  currentY -= 14;

  page.drawText(sanitizeTextForPdf(`Cod document: ${template.shortCode}`), {
    x: marginX,
    y: currentY,
    size: 8,
    font: fontRegular,
    color: darkGray,
  });

  // Top registration number box (standard official layout on top right)
  const regBoxWidth = 180;
  const regBoxHeight = 45;
  page.drawRectangle({
    x: width - marginX - regBoxWidth,
    y: height - 50 - regBoxHeight + 10,
    width: regBoxWidth,
    height: regBoxHeight,
    borderColor: lightGray,
    borderWidth: 0.8,
  });

  page.drawText(sanitizeTextForPdf('Nr. inregistrare: ______________'), {
    x: width - marginX - regBoxWidth + 10,
    y: height - 50 - 10,
    size: 8.5,
    font: fontRegular,
    color: darkGray,
  });

  page.drawText(sanitizeTextForPdf('Data: _____ / _____ / 202___'), {
    x: width - marginX - regBoxWidth + 10,
    y: height - 50 - 26,
    size: 8.5,
    font: fontRegular,
    color: darkGray,
  });

  currentY -= 40;

  // Horizontal separator
  page.drawLine({
    start: { x: marginX, y: currentY },
    end: { x: width - marginX, y: currentY },
    thickness: 0.8,
    color: lightGray,
  });
  currentY -= 30;

  // 2. Document Title
  const titleText = sanitizeTextForPdf(template.title.toUpperCase());
  const titleWidth = fontBold.widthOfTextAtSize(titleText, 13.5);
  const titleX = (width - titleWidth) / 2;

  page.drawText(titleText, {
    x: titleX,
    y: currentY,
    size: 13.5,
    font: fontBold,
    color: black,
  });
  currentY -= 16;

  if (template.legalBasis) {
    const legalText = sanitizeTextForPdf(template.legalBasis);
    const legalWidth = fontItalic.widthOfTextAtSize(legalText, 8.5);
    page.drawText(legalText, {
      x: (width - legalWidth) / 2,
      y: currentY,
      size: 8.5,
      font: fontItalic,
      color: darkGray,
    });
    currentY -= 25;
  } else {
    currentY -= 15;
  }

  // 3. Institution Addressee
  const destinationText = sanitizeTextForPdf(formData.destinatar || template.institution);
  page.drawText(sanitizeTextForPdf('Catre:'), {
    x: marginX,
    y: currentY,
    size: 10.5,
    font: fontBold,
    color: black,
  });
  page.drawText(destinationText, {
    x: marginX + 45,
    y: currentY,
    size: 10.5,
    font: fontBold,
    color: black,
  });
  currentY -= 30;

  // 4. Citizen Identification
  const citizenName = `${formData.nume || ''} ${formData.prenume || ''}`.trim().toUpperCase();
  const cnp = formData.cnp || '_____________';
  const ciSeria = formData.ci_seria || '___';
  const ciNumar = formData.ci_numar || '______';
  const judet = formData.judet || 'Teleorman';
  const localitate = formData.localitate || 'Peretu';
  const adresa = formData.adresa || '';
  const telefon = formData.telefon || '';
  const email = formData.email || '';

  const idLine1 = sanitizeTextForPdf(
    `Subsemnatul(a), ${citizenName}, identificat(a) prin C.I. seria ${ciSeria} nr. ${ciNumar}, avand C.N.P. ${cnp},`
  );
  const idLine2 = sanitizeTextForPdf(
    `cu domiciliul in judetul ${judet}, localitatea ${localitate}, adresa: ${adresa}${telefon ? `, telefon: ${telefon}` : ''}${email ? `, email: ${email}` : ''},`
  );

  page.drawText(idLine1, {
    x: marginX,
    y: currentY,
    size: 10,
    font: fontRegular,
    color: black,
  });
  currentY -= 16;

  page.drawText(idLine2, {
    x: marginX,
    y: currentY,
    size: 10,
    font: fontRegular,
    color: black,
  });
  currentY -= 25;

  // 5. Request Introduction
  page.drawText(sanitizeTextForPdf('prin prezenta formulez urmatoarea:'), {
    x: marginX,
    y: currentY,
    size: 10,
    font: fontItalic,
    color: darkGray,
  });
  currentY -= 20;

  // 6. Request Specifics
  if (formData.obiect_solicitare || formData.obiect_petitie || formData.scop_solicitare || formData.scop_adeverinta) {
    let mainObjective = formData.obiect_solicitare || formData.obiect_petitie;
    if (formData.scop_solicitare) {
      const scopMap: Record<string, string> = {
        notariat_vanzare: 'Vanzare / Instrainare bunuri imobile (Notariat)',
        succesiune: 'Dezbatere succesiune / Mostenire',
        auto: 'Instrainare / Radiere autovehicul',
        banca: 'Obtinere credit bancar / Ipoteca',
        utilitati: 'Bransament utilitati',
        altele: 'Alte motive administrative',
      };
      mainObjective = `Eliberare certificat fiscal in scopul: ${scopMap[formData.scop_solicitare] || formData.scop_solicitare}`;
    }
    if (formData.scop_adeverinta) {
      const scopMap: Record<string, string> = {
        apia: 'Depunere dosar APIA (Cerere Unica de Plata)',
        producator: 'Eliberare Atestat de producator / Carnet comercializare',
        social: 'Dosar Ajutor Social / Venit Minim de Incluziune',
        veterinar: 'Dispensar Veterinar',
        altele: 'Alte proceduri administrative',
      };
      mainObjective = `Eliberare adeverinta Registru Agricol pentru: ${scopMap[formData.scop_adeverinta] || formData.scop_adeverinta} (An ${formData.an_referinta || '2026'})`;
    }

    if (mainObjective) {
      page.drawText(sanitizeTextForPdf('OBIECTUL SOLICITARII:'), {
        x: marginX,
        y: currentY,
        size: 9.5,
        font: fontBold,
        color: black,
      });
      currentY -= 14;

      page.drawText(sanitizeTextForPdf(mainObjective), {
        x: marginX + 10,
        y: currentY,
        size: 9.5,
        font: fontRegular,
        color: black,
      });
      currentY -= 20;
    }
  }

  // Location of issue (for petition)
  if (formData.locatie_problema) {
    page.drawText(sanitizeTextForPdf(`Locatia / Zona vizata: ${formData.locatie_problema}`), {
      x: marginX,
      y: currentY,
      size: 9.5,
      font: fontBold,
      color: black,
    });
    currentY -= 16;
  }

  // Multi-line request text
  const mainDetailsText =
    formData.continut_cerere ||
    formData.continut_petitie ||
    formData.suprafata_sau_animale ||
    formData.informatii_solicitate ||
    formData.detalii_bunuri ||
    '';

  if (mainDetailsText) {
    page.drawText(sanitizeTextForPdf('CONTINUTUL SI MOTIVELE CERERII:'), {
      x: marginX,
      y: currentY,
      size: 9.5,
      font: fontBold,
      color: black,
    });
    currentY -= 15;

    const words = sanitizeTextForPdf(mainDetailsText).split(/\s+/);
    let currentLine = '';
    const maxCharsPerLine = 84;

    for (const word of words) {
      if ((currentLine + ' ' + word).length > maxCharsPerLine) {
        page.drawText(currentLine.trim(), {
          x: marginX + 10,
          y: currentY,
          size: 9.5,
          font: fontRegular,
          color: black,
        });
        currentY -= 14;
        currentLine = word;
      } else {
        currentLine += (currentLine ? ' ' : '') + word;
      }
    }
    if (currentLine) {
      page.drawText(currentLine.trim(), {
        x: marginX + 10,
        y: currentY,
        size: 9.5,
        font: fontRegular,
        color: black,
      });
      currentY -= 18;
    }
  }

  // Annexes
  if (formData.acte_anexate) {
    page.drawText(sanitizeTextForPdf(`Anexe depuse in copie: ${formData.acte_anexate}`), {
      x: marginX,
      y: currentY,
      size: 9,
      font: fontItalic,
      color: darkGray,
    });
    currentY -= 16;
  }

  if (formData.solicitare_raspuns || formData.format_comunicare) {
    const respPref = formData.solicitare_raspuns || formData.format_comunicare;
    page.drawText(sanitizeTextForPdf(`Modalitate de comunicare a raspunsului: ${respPref}`), {
      x: marginX,
      y: currentY,
      size: 9,
      font: fontItalic,
      color: darkGray,
    });
    currentY -= 20;
  }

  // 7. Legal Disclaimer
  currentY -= 15;
  page.drawLine({
    start: { x: marginX, y: currentY },
    end: { x: width - marginX, y: currentY },
    thickness: 0.5,
    color: lightGray,
  });
  currentY -= 15;

  page.drawText(
    sanitizeTextForPdf(
      'Cunoscand prevederile art. 326 din Codul Penal privind falsul in declaratii, declar pe propria raspundere ca'
    ),
    {
      x: marginX,
      y: currentY,
      size: 8,
      font: fontItalic,
      color: darkGray,
    }
  );
  currentY -= 12;
  page.drawText(
    sanitizeTextForPdf(
      'datele inscrise in prezenta cerere sunt conforme cu realitatea. Imi exprim acordul pentru prelucrarea datelor'
    ),
    {
      x: marginX,
      y: currentY,
      size: 8,
      font: fontItalic,
      color: darkGray,
    }
  );
  currentY -= 12;
  page.drawText(
    sanitizeTextForPdf(
      'cu caracter personal conform Regulamentului (UE) 2016/679 (GDPR) in scopul solutionarii prezentei solicitari.'
    ),
    {
      x: marginX,
      y: currentY,
      size: 8,
      font: fontItalic,
      color: darkGray,
    }
  );

  // 8. Signature & Date Section
  currentY -= 45;

  page.drawText(sanitizeTextForPdf(`Data: ${currentDate}`), {
    x: marginX + 10,
    y: currentY,
    size: 10,
    font: fontBold,
    color: black,
  });

  page.drawText(sanitizeTextForPdf('Semnatura solicitantului:'), {
    x: width - marginX - 200,
    y: currentY,
    size: 10,
    font: fontBold,
    color: black,
  });

  currentY -= 25;
  page.drawLine({
    start: { x: width - marginX - 200, y: currentY },
    end: { x: width - marginX - 20, y: currentY },
    thickness: 1,
    color: black,
  });

  return await pdfDoc.save();
}
