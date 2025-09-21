import Image from "next/image";
import { redirect } from "next/navigation";

import Agent from "@/components/Agent";
import {
  getFeedbackByInterviewId,
  getInterviewById,
} from "@/lib/actions/general.action";
import { getCurrentUser } from "@/lib/actions/auth.action";
import DisplayTechIcons from "@/components/DisplayTechIcons";

// Define the expected type for route params if needed
type RouteParams = {
  params: Promise<{
    id: string;
  }>;
};

const InterviewDetails = async ({ params }: RouteParams) => {
  const { id } = await params;

  const user = await getCurrentUser();

  // Redirect if user is not authenticated
  if (!user?.id) {
    redirect("/sign-in");
    return null; // extra safety
  }

  const interview = await getInterviewById(id);
  if (!interview) {
    redirect("/");
    return null;
  }

  const feedback = await getFeedbackByInterviewId({
    interviewId: id,
    userId: user.id,
  });

  return (
    <>
      <div className="flex flex-row gap-4 justify-between">
        <div className="flex flex-row gap-4 items-center max-sm:flex-col">
          <div className="flex flex-row gap-4 items-center">
            <Image
              src="/profile-avatar.png"
              alt="profile-image"
              width={40}
              height={40}
              className="rounded-full object-cover size-[40px]"
            />
            <h3 className="capitalize">
              {interview.role ?? "Unknown"} Interview
            </h3>
          </div>
          <DisplayTechIcons techStack={interview.techstack ?? ""} />
        </div>

        <p className="bg-dark-200 px-4 py-2 rounded-lg h-fit">
          {interview.type ?? "General"}
        </p>
      </div>

      <Agent
        userName={user.name ?? "User"}
        userId={user.id}
        interviewId={id}
        type="interview"
        questions={interview.questions ?? []}
        feedbackId={feedback?.id}
      />
    </>
  );
};

export default InterviewDetails;
