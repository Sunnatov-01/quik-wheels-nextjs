import { NextResponse } from "next/server";
import {
  ROLE_DISPLAY_NAMES,
  validateApplicationPayload,
  type ApplicationPayload,
} from "@/lib/application";

function formatRecruitingMessage(data: ApplicationPayload): string {
  const lines = [
    "NEW DRIVER APPLICATION — QUIK WHEELS",
    `Applicant Type: ${ROLE_DISPLAY_NAMES[data.role]}`,
  ];

  if (data.role === "owner-operator" && data.truckType) {
    lines.push(`Truck Type: ${data.truckType}`);
  }

  lines.push(
    `Full Name: ${data.fullName}`,
    `Phone: ${data.phone}`,
    `Driving Experience: ${data.experience}`,
    `Home State: ${data.state}`
  );

  return lines.join("\n");
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const result = validateApplicationPayload(body);
  if (!result.valid) {
    return NextResponse.json(
      { ok: false, error: "Please check the required fields.", errors: result.errors },
      { status: 400 }
    );
  }

  const message = formatRecruitingMessage(result.data);
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    console.log("[/api/apply] Local dev mode (Telegram env vars not configured):\n" + message);
    return NextResponse.json({ ok: true });
  }

  try {
    const telegramResponse = await fetch(
      `https://api.telegram.org/bot${token}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text: message,
        }),
      }
    );

    if (!telegramResponse.ok) {
      const errorText = await telegramResponse.text();
      console.error("[/api/apply] Telegram API error:", telegramResponse.status, errorText);
      return NextResponse.json(
        { ok: false, error: "Unable to deliver application right now. Please try again or call recruiting." },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[/api/apply] Failed to send application:", err);
    return NextResponse.json(
      { ok: false, error: "Unable to deliver application right now. Please try again or call recruiting." },
      { status: 502 }
    );
  }
}
