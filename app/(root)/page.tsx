import Link from "next/link";
import Image from "next/image";
import { redirect } from "next/navigation";

import { Button } from "@/components/ui/button";
import InterviewCard from "@/components/InterviewCard";

import { getCurrentUser } from "@/lib/actions/auth.action";
import {
  getInterviewsByUserId,
  getLatestInterviews,
} from "@/lib/actions/general.action";

async function Home() {
  const user = await getCurrentUser();

  // Early user check: redirect if not authenticated
  if (!user?.id) {
    redirect("/sign-in");
    return null; // extra safety, stops further rendering
  }

  let userInterviews = null;
  let allInterview = null;

  try {
    [userInterviews, allInterview] = await Promise.all([
      getInterviewsByUserId(user.id),
      getLatestInterviews({ userId: user.id }),
    ]);
  } catch (error) {
    console.error("Error loading interviews:", error);
    // Continue with null values, will show appropriate messages
  }

  const hasPastInterviews = (userInterviews?.length ?? 0) > 0;
  const hasUpcomingInterviews = (allInterview?.length ?? 0) > 0;

  return (
    <>
      <section className="card-cta">
        <div className="flex flex-col gap-6 max-w-lg">
          <h2>Ace Your Interviews with MockBuddys AI-Powered Practice</h2>
          <p className="text-lg">
            Practice with realistic scenarios and receive detailed professional
            feedback
          </p>

          <Button asChild className="btn-primary max-sm:w-full">
            <Link href="/interview">Start an Interview</Link>
          </Button>
        </div>

        <Image
          src="/profile-avatar.png"
          alt="Professional AI interview assistant"
          width={400}
          height={400}
          className="max-sm:hidden rounded-lg shadow-lg"
          priority
        />
      </section>

      <section className="flex flex-col gap-6 mt-8">
        <h2>Your Interviews</h2>

        <div className="interviews-section">
          {hasPastInterviews ? (
            userInterviews!.map((interview) => (
              <InterviewCard
                key={interview.id}
                userId={user.id}
                interviewId={interview.id}
                role={interview.role ?? ""}
                type={interview.type ?? ""}
                techstack={interview.techstack ?? ""}
                createdAt={interview.createdAt ?? ""}
              />
            ))
          ) : (
            <p>You haven&apos;t taken any interviews yet</p>
          )}
        </div>
      </section>

      <section className="flex flex-col gap-6 mt-8">
        <h2>Take Interviews</h2>

        <div className="interviews-section">
          {hasUpcomingInterviews ? (
            allInterview!.map((interview) => (
              <InterviewCard
                key={interview.id}
                userId={user.id}
                interviewId={interview.id}
                role={interview.role ?? ""}
                type={interview.type ?? ""}
                techstack={interview.techstack ?? ""}
                createdAt={interview.createdAt ?? ""}
              />
            ))
          ) : (
            <p>There are no interviews available</p>
          )}
        </div>
      </section>
    </>
  );
}

export default Home;
