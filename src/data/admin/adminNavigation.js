// File-Path/src/data/admin/adminNavigation.js
export const adminMenus = Object.freeze({

  HOME: [

    { name: "ADD APPRENTICE JOBS", path: "/admin/home/add-jobs" },

    { name: "APPRENTICE JOBS LIST", path: "/admin/home/jobs-list" },

    { name: "UPCOMING APPRENTICE JOBS", path: "/admin/home/upcoming-jobs-list" }

  ],

  SELECTION: [

    { name: "SHORTLIST CANDIDATE", path: "/admin/selection/shortlist" },

    { name: "UPLOAD DATA", path: "/admin/selection/upload-data" },

    { name: "FINAL SHORTLIST", path: "/admin/selection/final-shortlist" }

  ],

  "AUDIT TRAIL": [

    { name: "CANDIDATE LIST", path: "/admin/audit/candidate-list" }

  ],

  MASTERS: [

    { name: "EDUCATION", path: "/admin/masters/education" },

    { name: "TRADES", path: "/admin/masters/trades" },

    { name: "EMAIL TEMPLATE", path: "/admin/masters/email-template" },

    { name: "DOMICILE STATE", path: "/admin/masters/domicile" },

    { name: "CITY", path: "/admin/masters/city" },

    { name: "COMMENTS", path: "/admin/masters/comments" },

    { name: "LOGIN CATEGORY", path: "/admin/masters/login-category" }

  ],

  ACTION: [

    { name: "CHANGE PASSWORD", path: "/admin/action/change-password" },

    { name: "LOGOUT", path: "/auth/logout" }

  ]

});