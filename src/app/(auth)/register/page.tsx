"use client";
import React from 'react'
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import {
    InputOTP,
    InputOTPGroup,
    InputOTPSlot,
} from "@/components/ui/input-otp"
import { useState } from 'react'
import { useEffect } from 'react';
import { VerifyOtp } from '@/lib/Otp.helpers';
import { ResendOtp } from '@/lib/Otp.helpers';
import { SendOtp } from '@/lib/Otp.helpers';

const register = () => {
    // State variables for phone verification
    const [PhoneVerificationInitiated, setPhoneVerificationInitiated] = useState(false);
    const [PhoneNumber, SetPhoneNumber] = useState("");
    const [SmsUserOtp, setSmsUserOtp] = useState("");
    const [SmsOtpVerified, SetSmsOtpVerified] = useState(false)

    // State variables for email verification
    const [EmailVerificationInitiated, setEmailVerificationInitiated] = useState(false);
    const [Email, SetEmail] = useState("");
    const [EmailUserOtp, setEmailUserOtp] = useState("");
    const [EmailOtpVerified, SetEmailOtpVerified] = useState(false);

    // State variable for error message
    const [ErrorMessage, SetErrorMessage] = useState("")

    // Phone OTP verification handlers
    const handleVerifyOtp = async (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        setPhoneVerificationInitiated(true);
        console.log("Button clicked otp verified" + SmsUserOtp);
        const response = await fetch(`/api/messaging/VerifyOtpSms?otp=${SmsUserOtp}`)
        const data = await response.json()
        console.log(data);
        if (data.status === 200) {
            SetErrorMessage("");
            SetSmsOtpVerified(true);
        } else {
            SetErrorMessage("Incorrect OTP, Please try again");
        }
    }
    const handleSendOtp = async (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        SetErrorMessage("");
        if (PhoneNumber.length !== 10) {
            SetErrorMessage("Please enter a valid 10-digit phone number.");
            return;
        }
        console.log(PhoneNumber)
        setPhoneVerificationInitiated(true);
        const response = await fetch(`/api/messaging/SendOtpSms?phone=${PhoneNumber}`)
        const data = await response.json()

    }

    // Email OTP verification handlers
    const handleEmailSendOtp = async (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        SetErrorMessage("");

        if (!Email.includes("@")) {
            SetErrorMessage("Please enter a valid email address.");
            return;
        }

        const otpCode = Math.floor(100000 + Math.random() * 900000).toString(); // Generates 6-digit OTP
        const firstName = "User"; // Replace with actual first name if you have it

        try {
            const response = await fetch('/api/messaging/OtpEmail', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    firstName,
                    email: Email,
                    code: otpCode,
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                SetErrorMessage(data.error || "Failed to send email OTP.");
            } else {
                setEmailUserOtp(""); // Reset previous OTP if any
                setEmailVerificationInitiated(true);
                SetErrorMessage("OTP sent to your email.");
            }
        } catch (error) {
            console.error("Error sending email:", error);
            SetErrorMessage("An unexpected error occurred.");
        }
    };

    const handleEmailVerifyOtp = async (e: React.MouseEvent<HTMLButtonElement>) => {
        console.log("Button clicked otp verified" + EmailUserOtp);
        e.preventDefault();
    }


    return (
        <main className="flex min-h-screen w-screen flex-col items-center justify-center p-24">
            <div className='flex flex-col items-center justify-center space-y-4 border p-10 rounded-lg shadow-lg'>
                <h1 className="text-4xl font-bold">Register</h1>
                <form action="" className='flex flex-col space-y-4 gap-2 mx-10 my-10 w-full max-w-sm'>

                    {/* Email Input and OTP Verification */}
                    <div className='flex space-x-2'>
                        <Input
                            type="email"
                            value={Email}
                            className="w-[80%]"
                            onChange={(value) => SetEmail(value.target.value)}
                            placeholder="Enter your Email"
                        />
                        <Button
                            variant="outline"
                            onClick={handleEmailSendOtp}
                            className="w-[20%]"
                        >
                            {EmailVerificationInitiated ? "Resend OTP" : "Verify"}
                        </Button>
                    </div>

                    {/* Phone Number Input and OTP Verification */}
                    <div className={`flex space-x-2 ${PhoneVerificationInitiated ? "flex-col gap-3 items-center" : ""} w-full`}>
                        {SmsOtpVerified ? (
                            <div className="text-green-700 border border-green-700 w-full rounded-[4px] h-18 flex items-center justify-center text-center">
                                Phone number "******{PhoneNumber.slice(6)}" has been <br /> verified successfully.
                            </div>
                        ) : (
                            <>
                                <Input
                                    type="number"
                                    value={PhoneNumber}
                                    className="[appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none focus-visible:outline-none"
                                    onChange={(value) => SetPhoneNumber(value.target.value)}
                                    placeholder="Enter your Phone Number"
                                />

                                {PhoneVerificationInitiated && (
                                    <InputOTP
                                        maxLength={6}
                                        value={SmsUserOtp}
                                        onChange={(value: string) => setSmsUserOtp(value)}
                                    >
                                        <InputOTPGroup>
                                            <InputOTPSlot index={0} className="mx-1 p-5 border-1 active:border-blue-600 border-gray-500 rounded-lg" />
                                            <InputOTPSlot index={1} className="mx-1 p-5 border-1 active:border-blue-600 border-gray-500 rounded-lg" />
                                            <InputOTPSlot index={2} className="mx-1 p-5 border-1 active:border-blue-600 border-gray-500 rounded-lg" />
                                            <InputOTPSlot index={3} className="mx-1 p-5 border-1 active:border-blue-600 border-gray-500 rounded-lg" />
                                            <InputOTPSlot index={4} className="mx-1 p-5 border-1 active:border-blue-600 border-gray-500 rounded-lg" />
                                            <InputOTPSlot index={5} className="mx-1 p-5 border-1 active:border-blue-600 border-gray-500 rounded-lg" />
                                        </InputOTPGroup>
                                    </InputOTP>
                                )}

                                <div className={`flex gap-2 ${PhoneVerificationInitiated ? "w-full items-center justify-center" : ""}`}>
                                    <Button
                                        variant="outline"
                                        onClick={handleSendOtp}
                                        className={`${PhoneVerificationInitiated ? "w-[40%]" : ""}`}
                                    >
                                        {PhoneVerificationInitiated ? "Resend OTP" : "Verify"}
                                    </Button>

                                    {PhoneVerificationInitiated && (
                                        <Button
                                            variant="outline"
                                            onClick={handleVerifyOtp}
                                            className="w-[40%]"
                                        >
                                            Verify
                                        </Button>
                                    )}
                                </div>
                            </>
                        )}
                    </div>

                    <Input type="password" placeholder="Password" />
                    <Button variant="outline" type="submit">Register</Button>
                </form>
                {ErrorMessage ? (<div className='text-red-700'>{ErrorMessage}</div>) : null}
            </div>
        </main>
    )
}

export default register