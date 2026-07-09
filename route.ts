import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { prisma } from '@/lib/prisma';
import { authOptions } from '@/lib/auth';
import { getCollegeName, getLevelName } from '@/lib/utils';
import * as XLSX from 'xlsx';

export async function GET(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || session.user.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const format = searchParams.get('format') || 'xlsx';

    const reports = await prisma.report.findMany({ orderBy: { createdAt: 'desc' } });

    const data = reports.map(r => ({
      'التاريخ': new Date(r.createdAt).toLocaleString('ar-SA'),
      'الاسم': r.fullName,
      'الهاتف': r.phone,
      'الكلية': getCollegeName(r.college),
      'المستوى': getLevelName(r.level),
      'الملخصات': r.summaries,
      'التسجيلات': r.registrations,
      'المحاضرات': r.lectures,
      'المستفيدين': r.beneficiaries,
      'الاستمارات': r.forms,
      'المحلولة': r.solvedForms,
      'الفيديوهات': r.videos,
      'الاجتماعات': r.meetings,
      'الزيارات': r.visits,
      'الندوات': r.seminars,
      'الرحلات': r.trips,
      'الأنشطة': JSON.parse(r.activities || '[]').join(', '),
      'الملاحظات': r.notes,
    }));

    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'التقارير الأسبوعية');

    if (format === 'csv') {
      const csv = XLSX.utils.sheet_to_csv(ws);
      return new NextResponse(csv, {
        headers: {
          'Content-Type': 'text/csv; charset=utf-8',
          'Content-Disposition': 'attachment; filename="CSC_Reports.csv"',
        },
      });
    }

    const buf = XLSX.write(wb, { type: 'buffer', bookType: 'xlsx' });
    return new NextResponse(buf, {
      headers: {
        'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'Content-Disposition': 'attachment; filename="CSC_Reports.xlsx"',
      },
    });
  } catch (error) {
    console.error('Export error:', error);
    return NextResponse.json({ error: 'Export failed' }, { status: 500 });
  }
}
