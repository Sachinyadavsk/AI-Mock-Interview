"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { db } from '../../../../utils/db.js';
import { MockInterview } from "../../../../utils/schema.js";
import { eq } from "drizzle-orm";
import Webcam from "react-webcam";
import { Lightbulb, WebcamIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link.js";

const Interview = () => {
    const [interviewData, SetInterviewData] = useState("");
    const [webCamEnabled, setWebCamEnabled] = useState(false);
    const params = useParams();

    useEffect(() => {
        console.log(params.interviewId);
        GetInterviewDetails();
    }, [params]);

    /**
     * Used to Get Interview Details by MockId/Interview Id
     */

    const GetInterviewDetails = async () => {
        const result = await db.select().from(MockInterview)
            .where(eq(MockInterview.mockId, params.interviewId))
        SetInterviewData(result[0]);
    }

    return (
        <div className="my-10">
            <h2 className="font-bold text-2xl">Let's Get Started </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 my-2">
                <div className="flex flex-col my-5 gap-5">
                    <div className="flex flex-col p-5 rounded-lg border">
                        <h2 className="text-lg"><strong>Job Role/Job Position:</strong>{interviewData.jobPosition}</h2>
                        <h2 className="text-lg"><strong>Job Description/Teac Stack:</strong>{interviewData.jobDesc}</h2>
                        <h2 className="text-lg"><strong>Year of Experience:</strong>{interviewData.jobExperince}</h2>
                    </div>
                    <div className="p-5 border rounded-lg border-e-yellow-300 bg-yellow-100">
                        <h2 className="flex gap-2 items-center text-yellow-500"><Lightbulb /><strong>Information</strong></h2>
                        <h2 className="mt-3 text-yellow-500">{process.env.NEXT_PUBLIC_INFORMATION}</h2>
                    </div>
                </div>
                <div>

                    {
                        webCamEnabled ?
                            <Webcam
                                onUserMedia={() => setWebCamEnabled(true)}
                                onUserMediaError={() => setWebCamEnabled(false)}
                                mirrored={true}
                                style={{
                                    height: 300,
                                    width: 300
                                }} />
                            :
                            <>
                                <WebcamIcon className="h-72 w-full my-7 p-20 bg-secondary rounded-lg border" />
                                <Button variant="ghost" className="w-full" onClick={() => setWebCamEnabled(true)}>Enable Web Cam and Microphone</Button>
                            </>

                    }
                </div>
            </div>
            <div className="flex justify-end items-end">
                <Link href={'/dashboard/interview/'+params.interviewId+'/start'}>
                    <Button className="cursor-pointer">Start Interview</Button>
                </Link>
            </div>
        </div>
    );
};

export default Interview;
