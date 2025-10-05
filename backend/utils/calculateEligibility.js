export default function calculateEligibility(student = {}, eligibility = {}) {
  const studentCgpa = Number(student.cgpa || 0);
  const studentExamScore = Number(student.entranceExam || 0);

  const minCGPA = Number(eligibility.minCGPA || 0);
  const minExamScore = Number(eligibility.minExamScore || 0);

  const cgpaOk = studentCgpa >= minCGPA;
  const examOk = studentExamScore >= minExamScore;

  const eligible = cgpaOk && examOk;

  // Optional score for ranking or progress bars
  const score = (studentCgpa * 10) + (studentExamScore / 10);

  return { eligible, score };
}
