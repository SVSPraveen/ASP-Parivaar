"use client";

import { useState } from "react";

interface TeamMember {
  name: string;
  role: string;
  bio: string;
  img: string;
  objectPosition: string;
}

const TEAM_MEMBERS: TeamMember[] = [
  {
    name: "Mr. Atul Kumar Mishra",
    role: "Founder & Managing Director",
    bio: "The visionary leader and guiding force behind Ajeevan Samarpan Parivaar. He leads the trust with compassion, ensuring transparency, innovation, and impactful execution in every initiative.",
    img: "/images/banner.jpg",
    objectPosition: "object-[50%_12%]",
  },
  {
    name: "Aman Singh Yadav",
    role: "Graphic Designer",
    bio: "Leading the creative vision and managing day-to-day operations to ensure the organization's message reaches every corner of society effectively.",
    img: "/images/tm4.jpg",
    objectPosition: "object-top",
  },
  {
    name: "Mr. Aman Rawat",
    role: "Head of Logistics",
    bio: "Manages logistics, resource coordination, and overall event management. He ensures smooth operations and timely support for all trust initiatives.",
    img: "/images/tm2.jpg",
    objectPosition: "object-top",
  },
  {
    name: "Mr. Kartikey Singh",
    role: "Head of Operations",
    bio: "Oversees the execution of welfare programs and manages teams on the ground. He ensures every project is implemented effectively.",
    img: "/images/ot12.jpg",
    objectPosition: "object-top",
  },
  {
    name: "Mr. Aarib Aleem Khan",
    role: "Director of Strategy",
    bio: "Responsible for long-term planning, partnerships, and strategic growth. He identifies new opportunities to expand our reach and impact.",
    img: "/images/ot13.jpg",
    objectPosition: "object-top",
  },
  {
    name: "Mrs. Tamsheel Rayini",
    role: "Legal Affairs Coordinator",
    bio: "Handles all legal documentation, compliance, and regulatory matters. She ensures the trust operates within the legal framework.",
    img: "/images/ot15.png",
    objectPosition: "object-top",
  },
  {
    name: "SVS Praveen",
    role: "Software Developer",
    bio: "The technical mind behind our digital presence, ensuring our message of service reaches the digital world seamlessly.",
    img: "/images/prav.jpeg",
    objectPosition: "object-top",
  },
];

const FALLBACK_IMAGE = "/images/logo.png";

function TeamMemberCard({ member }: { member: TeamMember }) {
  const [imgSrc, setImgSrc] = useState(member.img);
  const [didFallback, setDidFallback] = useState(false);

  const handleImageError = () => {
    if (!didFallback) {
      setDidFallback(true);
      setImgSrc(FALLBACK_IMAGE);
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
      <div className="aspect-[7/8] w-full overflow-hidden bg-stone-100 flex items-center justify-center">
        <img
          src={imgSrc}
          alt={member.name}
          onError={handleImageError}
          className={
            didFallback
              ? "w-40 h-40 object-contain p-4"
              : `w-full h-full object-cover ${member.objectPosition}`
          }
        />
      </div>
      <div className="p-6 flex-grow flex flex-col">
        <h2 className="text-xl font-bold text-gray-900 mb-1">{member.name}</h2>
        <p className="text-green-700 font-semibold text-sm mb-3">
          {member.role}
        </p>
        <p className="text-gray-600 text-sm mb-4 flex-grow leading-relaxed">
          {member.bio}
        </p>
        <div className="pt-3 border-t border-gray-100 text-gray-500 text-xs flex items-center gap-2">
          <i className="fas fa-map-marker-alt text-green-700" aria-hidden="true" />
          <span>Lucknow, India</span>
        </div>
      </div>
    </div>
  );
}

export default function TeamGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {TEAM_MEMBERS.map((member) => (
        <TeamMemberCard key={member.name} member={member} />
      ))}
    </div>
  );
}
