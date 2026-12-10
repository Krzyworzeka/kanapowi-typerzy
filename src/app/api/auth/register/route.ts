import { NextRequest, NextResponse } from "next/server";
import {
  createAuthContext,
  isSameOrigin,
  readSmallJson,
  safeError
} from "@/lib/auth-server";
import { registrationErrors } from "@/lib/auth-validation";

export async function POST(request: NextRequest) {
  if (process.env.DEMO_MODE === "1") {
    return NextResponse.json(
      { error: "W wersji demonstracyjnej użyj przekazanego konta testowego." },
      { status: 403 }
    );
  }
  if (!isSameOrigin(request)) {
    return NextResponse.json({ error: "Żądanie odrzucone." }, { status: 403 });
  }

  const input = await readSmallJson(request);
  if (!input) {
    return NextResponse.json({ error: "Nieprawidłowe dane formularza." }, { status: 400 });
  }
  const fieldErrors = registrationErrors(input);
  if (Object.keys(fieldErrors).length) {
    return NextResponse.json({ fieldErrors }, { status: 400 });
  }

  try {
    const context = createAuthContext(request);
    const { data, error } = await context.auth.auth.signUp({
      email: input.email as string,
      password: input.password as string,
      options: { data: { nick: input.nick as string } }
    });

    if (error || !data.user) {
      return context.json(
        { error: "Nie udało się utworzyć konta. Sprawdź dane i spróbuj ponownie." },
        400
      );
    }
    return context.json({ ok: true, needsConfirmation: !data.session });
  } catch {
    return safeError();
  }
}
