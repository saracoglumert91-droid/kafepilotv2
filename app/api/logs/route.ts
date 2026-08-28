import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function GET() {
  try {
    const logFilePath = path.join(process.cwd(), 'data', 'activity_logs.json');
    if (!fs.existsSync(logFilePath)) {
      return NextResponse.json({ success: true, data: [] });
    }
    const content = fs.readFileSync(logFilePath, 'utf-8');
    return NextResponse.json({ success: true, data: JSON.parse(content) });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}