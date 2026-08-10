import { NextRequest, NextResponse } from 'next/server';
import { getFormTemplateBySlug } from '@/lib/forms-config';
import { generateOfficialPdf } from '@/lib/pdf-generator';
import { incrementFormsGenerated } from '@/lib/db';
import { getSession } from '@/lib/auth';

export async function POST(request: NextRequest) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json(
        { success: false, message: 'Acces neautorizat. Autentificarea este obligatorie.' },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { slug, formData } = body;

    if (!slug || !formData) {
      return NextResponse.json(
        { success: false, message: 'Lipsesc datele formularului.' },
        { status: 400 }
      );
    }

    const template = getFormTemplateBySlug(slug);
    if (!template) {
      return NextResponse.json(
        { success: false, message: 'Tipul de formular nu a fost găsit.' },
        { status: 404 }
      );
    }

    // Generate the PDF bytes
    const pdfBytes = await generateOfficialPdf({
      template,
      formData,
      locationName: session.location || 'Ghișeul AUR Peretu',
    });

    // Increment forms counter asynchronously
    await incrementFormsGenerated(1);

    // Return the PDF buffer
    return new NextResponse(Buffer.from(pdfBytes), {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `inline; filename="${slug}-${Date.now()}.pdf"`,
      },
    });
  } catch (error) {
    console.error('Error generating PDF:', error);
    return NextResponse.json(
      { success: false, message: 'A apărut o eroare la generarea fișierului PDF.' },
      { status: 500 }
    );
  }
}
