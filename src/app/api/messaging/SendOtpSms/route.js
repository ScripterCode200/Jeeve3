import { NextResponse, NextRequest } from "next/server";
import twilio from "twilio";

const account_sid = process.env.TWILIO_ACCOUNT_SID
const service_id = process.env.TWILIO_SERVICE_SID
const token = process.env.TWILIO_AUTH_TOKEN

const client = twilio(account_sid, token);

export async function GET(request) {
    try {
        const { searchParams } = new URL(request.url)
        const Phone = searchParams.get("phone");


        const Verification = await client.verify.v2
            .services(service_id)
            .verifications.create({
                to: `+91${Phone}`,
                channel: "sms"
            });
        console.log(Verification.status)

    } catch (error) {
        console.log(error)
        return NextResponse.json(
            { message: "SMS Rout" + error },
            { status: 500 }
        )
    }
}