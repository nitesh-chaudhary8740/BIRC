// File-path: src/data/apprenticeJobsData.js

export const apprenticeJobsData = [
  {
    id: 1,
    srNo: 1,
    adReferenceNo: "213",
    groupName: "Group A",
    jobTitle: "1",
    postsAvailable: 1,
    jobPostingDate: "20/11/2024",
    lastDateToApply: "21/11/2024",
    responseCount: 0,
    status: "APP" // APP for Approved (Green), BLK for Blocked (Red)
  },
  {
    id: 2,
    srNo: 2,
    adReferenceNo: "MDLATS/01/2024 SELECTION OF TRADE APPRENTICES BATCH 2024",
    groupName: "Group B",
    jobTitle: "GROUP B ITI PASSED",
    postsAvailable: 240,
    jobPostingDate: "12/06/2024",
    lastDateToApply: "08/02/2025",
    responseCount: 4,
    status: "APP"
  },
  {
    id: 3,
    srNo: 3,
    adReferenceNo: "MDLATS/01/2024 SELECTION OF TRADE APPRENTICES BATCH 2024",
    groupName: "Group C",
    jobTitle: "GROUP C (CLASS 8TH PASSED) - NON ITI GROUP",
    postsAvailable: 60,
    jobPostingDate: "03/04/2024",
    lastDateToApply: "11/02/2025",
    responseCount: 1,
    status: "APP"
  },
  {
    id: 4,
    srNo: 4,
    adReferenceNo: "MDLATS/01/2024 SELECTION OF TRADE APPRENTICES BATCH 2024",
    groupName: "Group A",
    jobTitle: "GROUP 'A' (10TH CLASS PASSED) - NON ITI GROUP",
    postsAvailable: 218,
    jobPostingDate: "12/06/2024",
    lastDateToApply: "02/07/2024",
    responseCount: 0,
    status: "APP"
  },
  {
    id: 5,
    srNo: 5,
    adReferenceNo: "ADVT/MDLATS/3/2023",
    groupName: "Group D",
    jobTitle: "SELECTION OF ENGINEERING DIPLOMA, ENGINEERING GRADUATE & GENERAL STREAM GRADUATE APPRENTICES",
    postsAvailable: 200,
    jobPostingDate: "22/12/2023",
    lastDateToApply: "11/01/2024",
    responseCount: 1,
    status: "BLK"
  },
  {
    id: 6,
    srNo: 6,
    adReferenceNo: "MDLATS/02/2023",
    groupName: "Group B",
    jobTitle: "GROUP B - ITI PASSED GROUP",
    postsAvailable: 225,
    jobPostingDate: "11/06/2024",
    lastDateToApply: "12/06/2024",
    responseCount: 2319,
    status: "BLK"
  },
  {
    id: 7,
    srNo: 7,
    adReferenceNo: "MDLATS/02/2023",
    groupName: "Group C",
    jobTitle: "GROUP C - 8TH PASSED (NON ITI GROUP)",
    postsAvailable: 53,
    jobPostingDate: "11/06/2024",
    lastDateToApply: "11/06/2024",
    responseCount: 444,
    status: "BLK"
  },
  {
    id: 8,
    srNo: 8,
    adReferenceNo: "NOTIFICATION FOR ENGAGEMENT OF GENERAL STREAM GRADUATE APPRENTICES",
    groupName: "Group D",
    jobTitle: "GENERAL STREAM GRADUATE APPRENTICES",
    postsAvailable: 50,
    jobPostingDate: "19/12/2023",
    lastDateToApply: "19/12/2023",
    responseCount: 1338,
    status: "BLK"
  },
  {
    id: 9,
    srNo: 9,
    adReferenceNo: "MDLATS/01/2023",
    groupName: "Group A",
    jobTitle: "10TH PASSED (NON-ITI)",
    postsAvailable: 150,
    jobPostingDate: "10/01/2023",
    lastDateToApply: "30/01/2023",
    responseCount: 502,
    status: "BLK"
  },
  {
    id: 10,
    srNo: 10,
    adReferenceNo: "MDLATS/01/2023",
    groupName: "Group B",
    jobTitle: "ITI PASSED (TRADES)",
    postsAvailable: 300,
    jobPostingDate: "10/01/2023",
    lastDateToApply: "30/01/2023",
    responseCount: 890,
    status: "BLK"
  },
  // Data for Page 2 (Items 11-30)
  ...Array.from({ length: 20 }, (_, i) => ({
    id: i + 11,
    srNo: i + 11,
    adReferenceNo: `ADVT/MDLATS/${i + 11}/2022`,
    groupName: i % 2 === 0 ? "Group A" : "Group B",
    jobTitle: `ARCHIVED JOB POSTING ${i + 11}`,
    postsAvailable: Math.floor(Math.random() * 100) + 10,
    jobPostingDate: "01/01/2022",
    lastDateToApply: "15/01/2022",
    responseCount: Math.floor(Math.random() * 2000),
    status: "BLK"
  }))
];