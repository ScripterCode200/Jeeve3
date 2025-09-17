import React from 'react'
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"



const login = () => {
    return (
        <main className="flex min-h-screen w-screen flex-col items-center justify-center p-24">
            <div className='flex flex-col items-center justify-center space-y-4 border p-10 rounded-lg shadow-lg'>
                <h1 className="text-4xl font-bold">Login</h1>
                <form action="" className='flex flex-col space-y-4 w-full max-w-sm'>
                    <Input type="email" placeholder="Email" />
                    <Input type="password" placeholder="Password" />
                    <Button variant="outline" type="submit">Login</Button>
                </form>
            </div>
        </main>
    )
}

export default login