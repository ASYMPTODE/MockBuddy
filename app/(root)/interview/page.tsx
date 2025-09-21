"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const InterviewCreationPage = () => {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    role: "",
    level: "Entry",
    type: "Technical",
    techstack: "",
    amount: "5"
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await fetch("/api/vapi/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
                 body: JSON.stringify({
           role: formData.role,
           level: formData.level,
           type: formData.type,
           techstack: formData.techstack.split(",").map(tech => tech.trim()).filter(Boolean),
           amount: parseInt(formData.amount)
         }),
      });

      const data = await response.json();

      if (response.ok && data.interviewId) {
        toast.success("Interview created successfully!");
        router.push(`/interview/${data.interviewId}`);
      } else {
        toast.error(data.error || "Failed to create interview");
      }
    } catch (error) {
      console.error("Error creating interview:", error);
      toast.error("Failed to create interview. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <div className="card-border">
        <div className="card py-8 px-6">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold mb-2">Create Your MockBuddy Interview</h2>
            <p className="text-gray-600">
              Customize your AI-powered interview session with specific role, experience level, and technical focus.
            </p>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="role">Job Role *</Label>
              <Input
                id="role"
                placeholder="e.g., Frontend Developer, Data Scientist, Product Manager"
                value={formData.role}
                onChange={(e) => handleInputChange("role", e.target.value)}
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="level">Experience Level</Label>
                <select 
                  className="w-full p-3 border border-gray-300 rounded-lg bg-white dark:bg-gray-800 dark:border-gray-600"
                  value={formData.level}
                  onChange={(e) => handleInputChange("level", e.target.value)}
                >
                  <option value="Entry">Entry Level</option>
                  <option value="Mid">Mid Level</option>
                  <option value="Senior">Senior Level</option>
                  <option value="Lead">Lead Level</option>
                </select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="type">Interview Type</Label>
                <select 
                  className="w-full p-3 border border-gray-300 rounded-lg bg-white dark:bg-gray-800 dark:border-gray-600"
                  value={formData.type}
                  onChange={(e) => handleInputChange("type", e.target.value)}
                >
                  <option value="Technical">Technical</option>
                  <option value="Behavioral">Behavioral</option>
                  <option value="Mixed">Mixed</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="techstack">Technologies (comma-separated)</Label>
              <Input
                id="techstack"
                placeholder="e.g., React, TypeScript, Node.js, Python"
                value={formData.techstack}
                onChange={(e) => handleInputChange("techstack", e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="amount">Number of Questions</Label>
              <select 
                className="w-full p-3 border border-gray-300 rounded-lg bg-white dark:bg-gray-800 dark:border-gray-600"
                value={formData.amount}
                onChange={(e) => handleInputChange("amount", e.target.value)}
              >
                <option value="3">3 Questions</option>
                <option value="5">5 Questions</option>
                <option value="7">7 Questions</option>
                <option value="10">10 Questions</option>
              </select>
            </div>

            <Button 
              type="submit" 
              className="w-full btn-primary" 
              disabled={isLoading || !formData.role}
            >
              {isLoading ? "Creating Interview..." : "Create Interview"}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default InterviewCreationPage;
