// import { betterAuth } from "better-auth";
// import { MongoClient } from "mongodb";
// import { mongodbAdapter } from "better-auth/adapters/mongodb";
// import { jwt } from "better-auth/plugins";

// const client = new MongoClient(process.env.MONGODB_SERVER_URL);
// const db = client.db("edumanage");

// export const auth = betterAuth({
//    emailAndPassword: { 
//     enabled: true, 
//   }, 
//   user: {
//     additionalFields: {
//       role: {
//         type: "string",
//         required: false,
//         defaultValue: "student", 
//         input: false, 
//       },
//       isDemo: {
//   type: "boolean",
//   required: false,
//   defaultValue: false,
//   input: false,
// },
//       studentId: {
//         type: "string",
//         required: false,
//       },
//       class: {
//         type: "string",
//         required: false,
//       },
//       group: {
//         type: "string",
//         required: false,
//       },
//     },
//   },
//   database: mongodbAdapter(db, {
   
//     client
//   }),
//   session: {
//      cookieCache:{
//       enabled: true,
//       strategy: "jwt",
//       maxAge: 60 * 60 * 24 * 7,
//      },
//   },
//   plugins:[
//    jwt()
//   ],
// });


import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { jwt } from "better-auth/plugins";

const client = new MongoClient(process.env.MONGODB_SERVER_URL);
const db = client.db("edumanage");

export const auth = betterAuth({
   emailAndPassword: { 
    enabled: true, 
  }, 
  user: {
    additionalFields: {
      role: {
        type: "string",
        required: false,
        defaultValue: "student", 
        input: false, 
      },
      // 👇 নতুন: demo অ্যাকাউন্ট চেনার জন্য
      isDemo: {
        type: "boolean",
        required: false,
        defaultValue: false,
        input: false,
      },
      studentId: {
        type: "string",
        required: false,
      },
      class: {
        type: "string",
        required: false,
      },
      group: {
        type: "string",
        required: false,
      },
    },
  },
  database: mongodbAdapter(db, {
   
    client
  }),
  session: {
     cookieCache:{
      enabled: true,
      strategy: "jwt",
      maxAge: 60 * 60 * 24 * 7,
     },
  },
  // 👇 নতুন: লগইনে rate limit (গণনা MongoDB-তে থাকে, তাই Vercel-এ ঠিকমতো কাজ করে)
  rateLimit: {
    enabled: true,
    window: 60,
    max: 100,
    storage: "database",
    customRules: {
      "/sign-in/email": { window: 15 * 60, max: 10 },
      "/forget-password": { window: 15 * 60, max: 5 },
      "/request-password-reset": { window: 15 * 60, max: 5 },
    },
  },
  plugins:[
   jwt()
  ],
});