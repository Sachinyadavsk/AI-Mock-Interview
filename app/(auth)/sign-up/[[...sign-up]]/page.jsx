import { SignUp } from '@clerk/nextjs'

export default function Page() {
    return (
        <>
            <section className='bg-white'>
                <div className="w-full h-screen flex col-span-12 py-2 px-3 p-4 gap-4">
                    {/* left colum */}
                    <div className="col-span-12 md:col-span-6">
                        <img src="/images/signup.jpg" alt="" className='w-full h-screen' />
                    </div>
                    {/* rigt colum */}
                    <div className="col-span-12 md:col-span-6">
                        <SignUp />
                    </div>
                </div>
            </section>

        </>
    )

}