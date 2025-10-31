import clientPromise from "@/lib/mongodb";
import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const body = await request.json(); 
    const client = await clientPromise;
    const db = client.db("bitlinks");
    const collection = db.collection("url");

    const doc = await collection.findOne({shorturl: body.shorturl})
    if(doc){
        return Response.json({success: false, error: true, message: 'This URL already exists!'})
    }

    await collection.insertOne({
      url: body.url,
      shorturl: body.shorturl,
    });

    return NextResponse.json({
      success: true,
      error: false,
      message: "URL generated successfully",
    });
  } catch (error) {
    console.error("Error in /api/generate:", error);
    return NextResponse.json(
      { success: false, error: true, message: "Internal Server Error" },
      { status: 500 }
    );
  }
}
