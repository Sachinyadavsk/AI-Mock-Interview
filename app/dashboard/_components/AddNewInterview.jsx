"use client"
import React, { useState } from 'react'
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea"
import { chatSession } from '../../../utils/GeminiAIModel';
import { LoaderCircle } from 'lucide-react';
import { db } from '../../../utils/db';
import { MockInterview } from '../../../utils/schema';
import { v4 as uuidv4 } from 'uuid';
import { useUser } from '@clerk/nextjs';
import moment from 'moment/moment';
import { useRouter } from 'next/navigation';

function AddNewInterview() {
    const [openDialog, setOpenDialog] = useState(false);
    const [jobPosition, setJobPosition] = useState("");
    const [jobDesc, setJobDesc] = useState("");
    const [jobExperince, setJobExperince] = useState("");
    const [loading, setLoading] = useState(false);
    const [jsonResponse, setJsonResponse] = useState([]);
    const router = useRouter();
    const { user } = useUser();


    const onSubmit = async (e) => {
        setLoading(true);
        e.preventDefault();
        console.log(jobPosition, jobDesc, jobExperince);
        const InputPrompt = "Job position:" + jobPosition + ",Job Description:" + jobDesc + ", Years of Experience:" + jobExperince + ",Depends on Job Position, Job Description & Years of Experience give us " + process.env.NEXT_PUBLIC_INTERVIEW_QUESTION_COUNT + " interview question along with Answer in JSON format, Give us question and answer field on JSON";
        const result = await chatSession.sendMessage(InputPrompt);
        const MockJsonResp = (result.response.text()).replace('```json', '').replace('```', '');
        console.log(JSON.parse(MockJsonResp));
        setJsonResponse(MockJsonResp);

        if (MockJsonResp) {

            const resp = await db.insert(MockInterview).values({
                mockId: uuidv4(),
                jsonMockResp: MockJsonResp,
                jobPosition: jobPosition,
                jobDesc: jobDesc,
                jobExperince: jobExperince,
                createdBy: user?.primaryEmailAddress?.emailAddress ?? 'unknown',
                createdAt: new Date()
            }).returning({ mockId: MockInterview.mockId });

            console.log("Inserted ID:", resp[0]?.mockId);
            if (resp) {
                setOpenDialog(false);
                router.push('/dashboard/interview/' + resp[0]?.mockId);
            }
        } else {
            console.log("ERROR");
        }
        setLoading(false);
    }


    return (
        <div>
            <div className='p-10 border rounded-lg bg-secondary hover:scale-105
         hover:shadow-md cursor-pointer transition-all' onClick={() => setOpenDialog(true)}>
                <h2 className='text-lg text-center'>+ Add New </h2>
            </div>
            <Dialog open={openDialog}>

                <DialogContent className="max-w-2xl">
                    <DialogHeader>
                        <DialogTitle className="text-2xl">Tell us more about your job Interviewing</DialogTitle>
                        <form onSubmit={onSubmit}>
                            <div>
                                <h2>add Details about your job position/role, Job description and years experince</h2>
                            </div>
                            <div className='mt-7 my-3'>
                                <label className='font-bold'> Job Role/Position</label>
                                <Input type="text" placeholder="Ex. Full Stack Developer" required
                                    onChange={(event) => setJobPosition(event.target.value)} />
                            </div>
                            <div className='my-1'>
                                <label className='font-bold'> Job Description / Tech Stack (In short)</label>
                                <Textarea type="text" placeholder="Ex. React, Nodejs, Html, Css, Javascript Angular, MySql" required
                                    onChange={(event) => setJobDesc(event.target.value)} />
                            </div>
                            <div className='my-1'>
                                <label className='font-bold'>Years of experince</label>
                                <Input placeholder="Ex. 10" type="number" max="100" required
                                    onChange={(event) => setJobExperince(event.target.value)} />
                            </div>

                            <div className='flex gap-5 justify-end'>
                                <Button type="button" variant="ghost" onClick={() => setOpenDialog(false)}>Cancel</Button>
                                <Button type="submit" disabled={loading}>
                                    {loading ?
                                        <>
                                            <LoaderCircle className='animate-spin' />'Generating form AI'</> : 'Start Interview'
                                    }
                                </Button>
                            </div>
                        </form>
                    </DialogHeader>
                </DialogContent>
            </Dialog>
        </div>
    )
}

export default AddNewInterview