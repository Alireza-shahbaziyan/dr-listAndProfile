"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { useSelector} from "react-redux";
import {  useNavigate } from "react-router-dom";

export default function SkillsSection() {

  const [isExpanded, setIsExpanded] = useState(false);
  const skills = useSelector((state) => state.doctor?.doctor?.tags || []);
  const navigate = useNavigate(); // ✅ تغییر از Navigate به useNavigate

  const visibleSkills = isExpanded ? skills : skills.slice(0, 4);

  const handleClickOnTag = (query) => {
    navigate(`/?${query}`);
  };

  return (
    <div className="w-full" dir="rtl">
      <div className="md:w-1/2 w-full bg-card-bg rounded-3xl overflow-hidden">
        <div className="md:divide-y md:divide-accent-purple flex items-center gap-10 md:border-none border-b border-accent-purple w-full px-4 py-2">
          <div className="text-text-primary w-1/3 font-bold">تخصص شهر</div>

          {visibleSkills.map((specialty, index) => (
            <div key={index} className="transition-colors">
              <div onClick={()=> handleClickOnTag(specialty.query)} className="py-4 flex md:block items-start gap-7">
                <h3  className="whitespace-nowrap text-text-primary font-light text-center w-full bg-background-card py-2 px-4 rounded-lg">
                  {specialty.title}
                </h3>
              </div>
            </div>
          ))}
        </div>

        {skills.length > 4 && (
          <button
            onClick={() => setIsExpanded((prev) => !prev)}
            className="hidden w-full bg-accent-purple p-3 md:flex items-center justify-center text-text-primary hover:text-text-primary transition-colors"
          >
            <ChevronDown
              size={28}
              className={`text-accent-blue-dark transition-transform duration-300 ${
                isExpanded ? "rotate-180" : ""
              }`}
            />
          </button>
        )}
      </div>
    </div>
  );
}
