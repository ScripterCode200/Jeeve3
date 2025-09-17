import { NextResponse, NextRequest } from "next/server";
import twilio from "twilio";
// import searchP

const account_sid = process.env.TWILIO_ACCOUNT_SID
const service_id = process.env.TWILIO_SERVICE_SID
const token = process.env.TWILIO_AUTH_TOKEN

const client = twilio(account_sid, token);

export async function GET(request) {
    try {
        const {searchParams} = new URL(request.url)
        const otp = searchParams.get("otp");
        console.log(otp)

        const Verification = await client.verify.v2
        .services("VA5b46b37be45dbccbf6fde3a23d5dd51b")
        .verificationChecks.create({
            to: "+919256515211",
            code: otp
        });
        console.log(Verification.status)

        if(Verification.status === "approved"){
            return NextResponse.json({
                message: "OTP Verified",
                status: 200
            })

        }else{
            return NextResponse.json({
                message: "Incorrect OTP",
                code: 500
            })
        }
        
    } catch (error) {
        console.log(error)
        return NextResponse.json(
            {message: "SMS Rout" + error},
            {status: 500}
        )
    }
}