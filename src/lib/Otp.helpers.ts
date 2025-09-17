export const VerifyOtp = async (otp: string): Promise<{ success: boolean; message: string }> => {
    console.log(otp)
    return { success: true, message: "OTP Verified Successfully" }
}
export const ResendOtp = async (): Promise<{ success: boolean; message: string }> => {
    console.log("Otp Sent Successfully")
    return { success: true, message: "OTP Sent Successfully" }
}
export const SendOtp = async (PhoneNumber: string): Promise<{ success: boolean; message: string; Otp?: string }> => {
    try {
        if (!PhoneNumber || PhoneNumber.length !== 10) {
            return { success: false, message: "Please enter a valid number" };
        }
        const otp  = await GenerateOtp();

        return { success: true, message: "Otp Send Successfully", Otp: otp };
    } catch (error) {
        console.log(error);

        return { success: false, message: "Error generating OTP" };
    }
}
const GenerateOtp = () => {
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    return otp ;
}