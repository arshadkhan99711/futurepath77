import { College, COLLEGES_DATA } from '../data/database';

export interface StudentProfile {
  targetCourse: string; // 'B.Tech', 'MBBS', 'B.Com', 'BA', 'Law', 'Design', 'BBA', 'BCA', 'B.Arch', 'Any'
  preferredLocation: 'All' | 'Delhi' | 'Noida' | 'Greater Noida' | 'Gurugram';
  institutionType: 'All' | 'Government' | 'Private';
  maxAnnualFee: number; // 0 means any budget
  class12Stream: string;
  class12Percentage: number;
  entranceExam: string; // 'JEE Main', 'NEET UG', 'CUET UG', 'CLAT', 'NATA', 'UCEED', 'None'
  entranceScoreOrRank?: string;
  needsHostel: boolean;
  needsScholarship: boolean;
}

export interface RecommendationResult {
  ambitious: College[];
  match: College[];
  alternative: College[];
  totalEvaluated: number;
  explanation: string;
}

export function recommendColleges(profile: StudentProfile): RecommendationResult {
  let colleges = [...COLLEGES_DATA];

  // 1. Filter by location if specified
  if (profile.preferredLocation !== 'All') {
    colleges = colleges.filter((c) => c.location === profile.preferredLocation);
  }

  // 2. Filter by institution type
  if (profile.institutionType === 'Government') {
    colleges = colleges.filter((c) => c.isGovt);
  } else if (profile.institutionType === 'Private') {
    colleges = colleges.filter((c) => !c.isGovt);
  }

  // 3. Filter by course if specified
  if (profile.targetCourse && profile.targetCourse !== 'Any') {
    const courseTerm = profile.targetCourse.toLowerCase();
    colleges = colleges.filter((c) =>
      c.courses.some(
        (course) =>
          course.degree.toLowerCase().includes(courseTerm) ||
          course.specialization.toLowerCase().includes(courseTerm)
      )
    );
  }

  // If strict filtering left too few results, broaden slightly to nearby locations
  if (colleges.length < 3 && profile.preferredLocation !== 'All') {
    const allMatchingCourse = COLLEGES_DATA.filter((c) => {
      if (profile.targetCourse && profile.targetCourse !== 'Any') {
        const courseTerm = profile.targetCourse.toLowerCase();
        return c.courses.some(
          (course) =>
            course.degree.toLowerCase().includes(courseTerm) ||
            course.specialization.toLowerCase().includes(courseTerm)
        );
      }
      return true;
    });
    if (allMatchingCourse.length > 0) {
      colleges = allMatchingCourse;
    }
  }

  // Score each college for categorization
  const scored = colleges.map((college) => {
    let prestigeScore = 0; // IIT, AIIMS, SRCC, Hindu, NLUD, DTU have high prestige
    const isTopTier =
      college.id === 'iit-delhi' ||
      college.id === 'aiims-delhi' ||
      college.id === 'srcc-delhi' ||
      college.id === 'nlud-delhi' ||
      college.id === 'hindu-delhi' ||
      college.id === 'st-stephens-delhi' ||
      college.id === 'iiit-delhi' ||
      college.id === 'mdi-gurugram';

    if (isTopTier) {
      prestigeScore += 40;
    }

    // Fee alignment
    const minFee = college.annualFeeRange.min;
    const feeFitsBudget = profile.maxAnnualFee === 0 || minFee <= profile.maxAnnualFee;

    // Exam match bonus
    const acceptedExams = college.courses.flatMap((c) => c.acceptedExams);
    const examMatches =
      profile.entranceExam !== 'None' &&
      acceptedExams.some((exam) =>
        exam.toLowerCase().includes(profile.entranceExam.toLowerCase())
      );

    // Hostel alignment
    const hostelFits = !profile.needsHostel || college.hostel.available;

    // Scholarship alignment
    const scholarshipFits = !profile.needsScholarship || college.scholarships.length > 0;

    return {
      college,
      isTopTier,
      feeFitsBudget,
      examMatches,
      hostelFits,
      scholarshipFits,
      placementAvg: college.placements.averagePackageLPA,
      minFee
    };
  });

  const ambitious: College[] = [];
  const match: College[] = [];
  const alternative: College[] = [];

  scored.forEach((item) => {
    if (item.isTopTier) {
      ambitious.push(item.college);
    } else if (item.feeFitsBudget && (item.examMatches || profile.class12Percentage >= 70)) {
      match.push(item.college);
    } else {
      alternative.push(item.college);
    }
  });

  // Ensure balance if any category is empty
  if (match.length === 0 && alternative.length > 0) {
    match.push(...alternative.splice(0, Math.min(3, alternative.length)));
  }

  return {
    ambitious: ambitious.slice(0, 4),
    match: match.slice(0, 6),
    alternative: alternative.slice(0, 4),
    totalEvaluated: colleges.length,
    explanation: `Evaluated ${colleges.length} institutions across Delhi NCR for ${profile.targetCourse || 'your profile'} considering location (${profile.preferredLocation}), budget, and entrance requirements.`
  };
}
