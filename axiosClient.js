import axios from "axios";

export async function GET(request) {
  try {
    const res = await axios.get("https://admin-web.pupuk-kujang.co.id/api/v1/pemasaran/product");
    return new Response(JSON.stringify(res.data), {
      status: 200,
      headers: { "Content-Type": "application/json" }
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), { status: 500, headers: { "Content-Type": "application/json" } });
  }
}