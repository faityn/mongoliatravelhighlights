import { createHash } from "node:crypto";
import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const uploadFolder = "mongolia-adventure";

export async function POST(request: Request) {
  const authorization = request.headers.get("authorization");
  const accessToken = authorization?.match(/^Bearer (.+)$/i)?.[1];
  if (!accessToken) {
    return NextResponse.json({ error: "Sign in as an administrator to upload images." }, { status: 401 });
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;
  if (!supabaseUrl || !supabaseKey || !cloudName || !apiKey || !apiSecret) {
    return NextResponse.json(
      { error: "Image uploads are not configured. Set the Supabase public key and Cloudinary server credentials, then restart the app." },
      { status: 503 },
    );
  }
  if (supabaseKey.startsWith("sb_secret_")) {
    return NextResponse.json(
      { error: "Use a Supabase publishable or legacy anon key, not a secret key." },
      { status: 503 },
    );
  }

  try {
    const supabase = createClient(supabaseUrl, supabaseKey, {
      global: { headers: { Authorization: `Bearer ${accessToken}` } },
      auth: { autoRefreshToken: false, persistSession: false },
    });
    const { data: userData, error: authError } =
      await supabase.auth.getUser(accessToken);
    if (authError || !userData.user) {
      return NextResponse.json({ error: "Your session has expired. Sign in again." }, { status: 401 });
    }

    const { data: admin, error: adminError } = await supabase
      .from("admin_users")
      .select("user_id")
      .eq("user_id", userData.user.id)
      .maybeSingle();
    if (adminError) {
      console.error("Could not verify Cloudinary upload administrator:", adminError.message);
      return NextResponse.json({ error: "Could not verify administrator access." }, { status: 403 });
    }
    if (!admin) {
      return NextResponse.json({ error: "Only authorized administrators can upload images." }, { status: 403 });
    }

    const timestamp = Math.floor(Date.now() / 1000).toString();
    const parameters = `folder=${uploadFolder}&timestamp=${timestamp}`;
    const signature = createHash("sha1")
      .update(`${parameters}${apiSecret}`)
      .digest("hex");

    return NextResponse.json({
      cloudName,
      apiKey,
      timestamp,
      folder: uploadFolder,
      signature,
    });
  } catch (error) {
    console.error(
      "Cloudinary signature generation failed:",
      error instanceof Error ? error.message : "Unknown error",
    );
    return NextResponse.json({ error: "Could not prepare the image upload." }, { status: 500 });
  }
}
