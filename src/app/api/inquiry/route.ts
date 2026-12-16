import { NextResponse } from "next/server";
import { inquirySchema } from "@/lib/validation";
import { processInquirySubmission } from "@/services";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = inquirySchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid inquiry submission", issues: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const result = await processInquirySubmission(parsed.data);

    return NextResponse.json(
      {
        ok: result.ok,
        referenceId: result.referenceId,
        data: result.data,
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload" },
      { status: 400 }
    );
  }
}
