'use client'; // <-- Baris ini SANGAT PENTING, jangan dihapus!

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

// PERUBAHAN: Menambahkan 'brandName' untuk navbar dan 'fullName' untuk hero section
const portfolioData = {
  brandName: "Ghulam",
  fullName: "Ghulam Muhammad Ihsan",
  title: "Computer Science Student",
  socials: {
    github: "https://github.com/lammsann",
    linkedin: "https://www.linkedin.com/in/ghulam-muhammad-ihsan",
  },
  about: {
    p1: "Halo! Saya adalah seorang pengembang perangkat lunak yang bersemangat dalam menciptakan solusi digital yang inovatif dan efisien. Dengan pengalaman dalam pengembangan web modern, saya fokus pada pembuatan aplikasi yang tidak hanya fungsional tetapi juga memberikan pengalaman pengguna yang luar biasa.",
    p2: "Keahlian saya mencakup teknologi front-end dan back-end, memungkinkan saya untuk membangun aplikasi dari awal hingga akhir. Saya selalu antusias untuk mempelajari teknologi baru dan menerapkannya dalam proyek-proyek yang menantang.",
  },
  skills: ["React", "Node.js", "Tailwind CSS", "JavaScript", "TypeScript", "Next.js", "MongoDB", "Firebase", "HTML5", "CSS3", "Git", "Docker"],
  projects: [
    // {
    //   title: "Platform E-commerce",
    //   description: "Sebuah platform e-commerce lengkap dengan fitur manajemen produk, keranjang belanja, dan pembayaran.",
    //   tags: ["React", "Node.js", "MongoDB"],
    //   link: "#",
    //   image: "https://placehold.co/600x400/1e293b/94a3b8?text=E-commerce",
    // },
    // {
    //   title: "Aplikasi Manajemen Tugas",
    //   description: "Aplikasi kanban-style untuk mengatur tugas dan meningkatkan produktivitas tim.",
    //   tags: ["Next.js", "Firebase", "Tailwind CSS"],
    //   link: "#",
    //   image: "https://placehold.co/600x400/1e293b/94a3b8?text=Task+Manager",
    // },
    {
      title: "Website Portofolio Pribadi",
      description: "Desain dan pengembangan portofolio pribadi untuk menampilkan proyek dan keahlian.",
      tags: ["React", "Framer Motion", "CSS"],
      link: "#",
      image: "./web-portofolio.png",
    },
    //  {
    //   title: "Sistem Reservasi Hotel",
    //   description: "Sistem berbasis web untuk pemesanan kamar hotel dengan panel admin untuk manajemen.",
    //   tags: ["JavaScript", "PHP", "MySQL"],
    //   link: "#",
    //   image: "https://placehold.co/600x400/1e293b/94a3b8?text=Hotel+Booking",
    // },
  ],
  contact: {
    email: "ihsanghulam44@gmail.com",
  }
};

// --- Kumpulan Komponen Ikon & Logo ---

// Ikon Kontak
const MailIcon = (props) => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><rect width="20" height="16" x="2" y="4" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path></svg>);
const GithubIcon = (props) => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></svg>);
const LinkedinIcon = (props) => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect width="4" height="12" x="2" y="9"></rect><circle cx="4" cy="4" r="2"></circle></svg>);

// Ikon Skill
const skillIcons = {
    "React": <svg width="64px" height="64px" viewBox="0 0 64 64" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" xmlSpace="preserve" style={{fillRule:"evenodd",clipRule:'evenodd',strokeLinejoin:'round',strokeMiterlimit:2}}><circle cx="32.001" cy="31.955" r="4.478" style={{fill:'#00d8ff'}}/><path d="M32.33,22.516c7.635,0.052 15.965,0.609 21.683,5.708c0.168,0.15 0.33,0.306 0.488,0.467c1.349,1.375 2.054,3.595 0.965,5.422c-2.234,3.751 -7.23,5.387 -12.067,6.394c-7.234,1.506 -14.798,1.518 -22.029,0.192c-4.161,-0.764 -8.416,-2.103 -11.373,-4.904c-1.151,-1.09 -2.135,-2.524 -1.981,-4.12c0.25,-2.582 2.727,-4.239 4.812,-5.361c5.791,-3.116 12.847,-3.813 19.502,-3.798Zm-0.554,1.173c-7.224,0.049 -15.043,0.51 -20.621,5.129c-0.195,0.161 -0.383,0.33 -0.564,0.507c-0.117,0.114 -0.23,0.233 -0.339,0.355c-0.979,1.1 -1.316,2.867 -0.392,4.188c0.93,1.329 2.342,2.288 3.796,3.07c5.438,2.924 11.864,3.443 18.129,3.465c6.343,0.023 12.884,-0.555 18.487,-3.452c2.232,-1.155 4.744,-2.851 4.655,-5.035c-0.082,-2.004 -2.036,-3.242 -3.499,-4.126c-0.396,-0.239 -0.803,-0.46 -1.216,-0.668c-5.562,-2.787 -12.08,-3.447 -18.436,-3.433Z" style={{fill:'#00d8ff'}}/><path d="M42.115,10.703c2.793,0.071 4.24,3.429 4.431,5.909c0.038,0.493 0.052,0.988 0.046,1.483c-0.006,0.536 -0.035,1.072 -0.082,1.606c-0.589,6.612 -3.608,12.909 -7.163,18.724c-3.477,5.688 -7.717,11.36 -13.485,13.996c-1.907,0.872 -4.175,1.41 -5.863,0.437c-2.314,-1.333 -2.567,-4.451 -2.524,-6.816c0.011,-0.581 0.049,-1.162 0.109,-1.741c0.889,-8.56 5.228,-16.669 10.658,-23.655c3.168,-4.076 6.937,-8.119 11.632,-9.583c0.739,-0.231 1.326,-0.371 2.241,-0.36Zm-0.134,1.172c-3.279,0.052 -6.223,2.482 -8.83,5.007c-6.854,6.637 -11.905,15.464 -13.937,24.721c-0.157,0.717 -0.289,1.439 -0.386,2.166c-0.075,0.563 -0.13,1.129 -0.159,1.697c-0.023,0.452 -0.031,0.905 -0.017,1.358c0.01,0.354 0.033,0.708 0.072,1.06c0.029,0.269 0.068,0.537 0.117,0.803c0.037,0.197 0.08,0.393 0.13,0.588c0.041,0.158 0.087,0.315 0.139,0.471c0.409,1.233 1.463,2.411 2.878,2.45c3.301,0.09 6.409,-2.317 9.096,-4.933c4.717,-4.591 8.232,-10.36 10.978,-16.424c2.216,-4.896 4.243,-10.218 3.111,-15.607c-0.043,-0.204 -0.093,-0.406 -0.15,-0.606c-0.047,-0.163 -0.1,-0.324 -0.158,-0.483c-0.44,-1.199 -1.475,-2.271 -2.884,-2.268Z" style={{fill:'#00d8ff'}}/><path d="M22.109,10.747c3.564,0.069 6.765,2.488 9.607,5.197c5.186,4.943 9.011,11.231 11.913,17.849c2.248,5.127 4.316,10.882 2.478,16.292c-0.579,1.705 -2.044,3.265 -3.997,3.305c-3.581,0.072 -6.9,-2.532 -9.78,-5.335c-7.225,-7.034 -12.589,-16.32 -14.427,-26.168c-0.132,-0.704 -0.237,-1.414 -0.309,-2.127c-0.059,-0.582 -0.096,-1.167 -0.106,-1.752c-0.008,-0.472 0.002,-0.944 0.035,-1.414c0.022,-0.314 0.054,-0.626 0.097,-0.937c0.041,-0.292 0.093,-0.583 0.158,-0.871c0.043,-0.191 0.091,-0.38 0.146,-0.568c0.539,-1.843 1.941,-3.485 4.185,-3.471Zm-0.135,1.173c-2.087,0.046 -3.042,2.507 -3.234,4.234c-0.039,0.354 -0.063,0.711 -0.074,1.068c-0.014,0.456 -0.008,0.913 0.015,1.369c0.328,6.599 3.278,12.979 6.838,18.821c3.352,5.5 7.4,10.978 12.968,13.794c1.608,0.813 3.562,1.452 4.951,0.684c1.742,-0.964 1.956,-3.261 2.049,-4.973c0.025,-0.466 0.028,-0.934 0.013,-1.401c-0.018,-0.586 -0.064,-1.171 -0.133,-1.753c-0.642,-5.437 -3.05,-10.582 -5.816,-15.444c-3.442,-6.048 -7.659,-12.076 -13.627,-15.225c-1.236,-0.652 -2.574,-1.185 -3.95,-1.174Z" style={{fill:'#00d8ff'}}/></svg>,
    "Node.js": <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg"><path d="M17.1725 2.29872C16.4627 1.89953 15.5373 1.90132 14.8269 2.29872C11.2689 4.26227 7.71082 6.22641 4.15216 8.18906C3.45969 8.55335 2.99264 9.29698 3.00009 10.0688V21.9328C2.99509 22.7197 3.48622 23.4705 4.19655 23.8298C5.21871 24.3736 6.2118 24.9726 7.25244 25.4802C8.45451 26.0709 9.95843 26.2015 11.1752 25.5855C12.1629 25.075 12.6016 23.9395 12.6003 22.896C12.6083 18.9806 12.6016 15.0651 12.6034 11.1496C12.6269 10.9756 12.4962 10.7896 12.3064 10.7938C11.8517 10.7866 11.3964 10.7896 10.9417 10.7926C10.7699 10.7764 10.6022 10.9191 10.6152 11.0918C10.6091 14.982 10.6164 18.8734 10.6115 22.7642C10.6214 23.3024 10.2578 23.8196 9.73913 24.0014C8.5412 24.4213 5.12198 22.2012 5.12198 22.2012C4.9965 22.1431 4.91682 22.007 4.92912 21.8718C4.92912 17.9576 4.92973 14.0433 4.92912 10.1297C4.91187 9.97191 5.00912 9.8298 5.15402 9.76538C8.70033 7.8134 12.2448 5.85654 15.7911 3.90336C15.9143 3.82115 16.086 3.8214 16.2089 3.90396C19.7552 5.85654 23.3003 7.81161 26.8472 9.76368C26.9926 9.828 27.0857 9.9725 27.0709 10.1297C27.0703 14.0433 27.0721 17.9576 27.0697 21.8713C27.0802 22.0098 27.0086 22.144 26.8793 22.2048C23.3661 24.1462 19.8129 26.025 16.3315 28.0228C16.1796 28.1099 16.0075 28.2086 15.8373 28.1126C14.9218 27.6062 14.0174 27.0801 13.1049 26.5688C13.0057 26.5069 12.8794 26.4803 12.7759 26.5496C12.3668 26.7652 11.982 26.9398 11.5122 27.1258C10.8524 27.387 10.9578 27.4938 11.5529 27.8405C12.62 28.4444 13.6889 29.0459 14.756 29.6504C15.4585 30.0888 16.4024 30.12 17.1275 29.7149C20.6861 27.7538 24.2436 25.7904 27.8029 23.8293C28.5113 23.468 29.0049 22.7202 28.9999 21.9327V10.0688C29.0068 9.31264 28.5576 8.58227 27.886 8.21259C24.3156 6.23947 20.7435 4.27064 17.1725 2.29872Z" fill="#8CC84B"/><path d="M22.5419 11.2062C21.1452 10.459 19.4836 10.4192 17.9315 10.5169C16.8102 10.6277 15.6309 10.9371 14.814 11.7409C13.9761 12.5489 13.7937 13.8537 14.1917 14.9085C14.4769 15.6539 15.1948 16.1386 15.9372 16.395C16.8935 16.7326 17.8979 16.837 18.9026 16.9414C19.819 17.0366 20.7357 17.1319 21.6165 17.4042C21.9763 17.5234 22.3953 17.7058 22.5055 18.0973C22.6073 18.5609 22.4957 19.0998 22.1193 19.4219C20.9237 20.3682 17.5979 20.2232 16.4166 19.4784C15.939 19.1611 15.7332 18.5994 15.6495 18.0641C15.6402 17.8973 15.5059 17.7443 15.3248 17.757C14.8713 17.7516 14.4178 17.7528 13.9643 17.7564C13.8061 17.7431 13.6416 17.8557 13.6329 18.0172C13.5397 20.4689 15.7914 21.5377 17.9039 21.773C19.1108 21.888 20.3442 21.8814 21.5327 21.6224C22.4261 21.419 23.3219 21.0444 23.9369 20.3563C24.6953 19.52 24.8444 18.2749 24.5043 17.2332C24.2443 16.4559 23.5012 15.9573 22.7416 15.7008C21.7086 15.3466 20.4844 15.1562 19.5488 15.0671C18.1889 14.9376 16.5729 14.9905 16.188 14.0969C16.0345 13.629 16.1651 13.048 16.5951 12.7602C17.7328 11.9885 20.0483 12.091 21.2265 12.6675C21.7675 12.9384 22.081 13.4948 22.2104 14.0565C22.2344 14.2215 22.3454 14.3937 22.5364 14.3865C22.9868 14.3955 23.4372 14.3889 23.8875 14.3895C24.0422 14.4003 24.2116 14.313 24.2418 14.1546C24.2227 12.9806 23.6232 11.7788 22.5419 11.2062Z" fill="#8CC84B"/></svg>,
    "Tailwind CSS": <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg"><path d="M9,13.7q1.4-5.6,7-5.6c5.6,0,6.3,4.2,9.1,4.9q2.8.7,4.9-2.1-1.4,5.6-7,5.6c-5.6,0-6.3-4.2-9.1-4.9Q11.1,10.9,9,13.7ZM2,22.1q1.4-5.6,7-5.6c5.6,0,6.3,4.2,9.1,4.9q2.8.7,4.9-2.1-1.4,5.6-7,5.6c-5.6,0-6.3-4.2-9.1-4.9Q4.1,19.3,2,22.1Z" style={{fill:'#44a8b3'}}></path></svg>,
    "JavaScript": <svg aria-label="JavaScript" role="img" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg"><rect width="512" height="512" rx="15%" fill="#f7df1e"></rect><path d="M324 370c10 17 24 29 47 29c20 0 33-10 33 -24c0-16 -13 -22 -35 -32l-12-5c-35-15 -58 -33 -58 -72c0-36 27 -64 70 -64c31 0 53 11 68 39l-37 24c-8-15 -17 -21 -31 -21c-14 0-23 9 -23 21c0 14 9 20 30 29l12 5c41 18 64 35 64 76c0 43-34 67 -80 67c-45 0-74 -21 -88 -49zm-170 4c8 13 14 25 31 25c16 0 26-6 26 -30V203h48v164c0 50-29 72 -72 72c-39 0-61 -20 -72 -44z"></path></svg>,
    "TypeScript": <svg aria-label="TypeScript" role="img" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg"><rect width="512" height="512" rx="15%" fill="#3178c6"></rect><path fill="#ffffff" d="m233 284h64v-41H118v41h64v183h51zm84 173c8.1 4.2 18 7.3 29 9.4s23 3.1 35 3.1c12 0 23-1.1 34-3.4c11-2.3 20-6.1 28-11c8.1-5.3 15-12 19-21s7.1-19 7.1-32c0-9.1-1.4-17-4.1-24s-6.6-13-12-18c-5.1-5.3-11-10-18-14s-15-8.2-24-12c-6.6-2.7-12-5.3-18-7.9c-5.2-2.6-9.7-5.2-13-7.8c-3.7-2.7-6.5-5.5-8.5-8.4c-2-3-3-6.3-3-10c0-3.4.89-6.5 2.7-9.3s4.3-5.1 7.5-7.1c3.2-2 7.2-3.5 12-4.6c4.7-1.1 9.9-1.6 16-1.6c4.2 0 8.6.31 13 .94c4.6.63 9.3 1.6 14 2.9c4.7 1.3 9.3 2.9 14 4.9c4.4 2 8.5 4.3 12 6.9v-47c-7.6-2.9-16-5.1-25-6.5s-19-2.1-31-2.1c-12 0-23 1.3-34 3.8s-20 6.5-28 12c-8.1 5.4-14 12-19 21c-4.7 8.4-7 18-7 30c0 15 4.3 28 13 38c8.6 11 22 19 39 27c6.9 2.8 13 5.6 19 8.3s11 5.5 15 8.4c4.3 2.9 7.7 6.1 10 9.5c2.5 3.4 3.8 7.4 3.8 12c0 3.2-.78 6.2-2.3 9s-3.9 5.2-7.1 7.2s-7.1 3.6-12 4.8c-4.7 1.1-10 1.7-17 1.7c-11 0-22-1.9-32-5.7c-11-3.8-21-9.5-28.1-15.44z"></path></svg>,
    "Next.js": <svg viewBox="0 0 256 256" version="1.1" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid"><g><path d="M119.616813,0.0688905149 C119.066276,0.118932037 117.314565,0.294077364 115.738025,0.419181169 C79.3775171,3.69690087 45.3192571,23.3131775 23.7481916,53.4631946 C11.7364614,70.2271045 4.05395894,89.2428829 1.15112414,109.384595 C0.12512219,116.415429 0,118.492153 0,128.025062 C0,137.557972 0.12512219,139.634696 1.15112414,146.665529 C8.10791789,194.730411 42.3163245,235.11392 88.7116325,250.076335 C97.0197458,252.753556 105.778299,254.580072 115.738025,255.680985 C119.616813,256.106338 136.383187,256.106338 140.261975,255.680985 C157.453763,253.779407 172.017986,249.525878 186.382014,242.194795 C188.584164,241.068861 189.00958,240.768612 188.709286,240.518404 C188.509091,240.36828 179.124927,227.782837 167.86393,212.570214 L147.393939,184.922273 L121.743891,146.965779 C107.630108,126.098464 96.0187683,109.034305 95.9186706,109.034305 C95.8185728,109.009284 95.7184751,125.873277 95.6684262,146.465363 C95.5933529,182.52028 95.5683284,183.971484 95.1178886,184.82219 C94.4672532,186.048207 93.9667644,186.548623 92.915738,187.099079 C92.114956,187.499411 91.4142717,187.574474 87.6355816,187.574474 L83.3063539,187.574474 L82.1552297,186.848872 C81.4044966,186.373477 80.8539589,185.747958 80.4785924,185.022356 L79.9530792,183.896422 L80.0031281,133.729796 L80.0782014,83.5381493 L80.8539589,82.5623397 C81.25435,82.0369037 82.1051808,81.3613431 82.7057674,81.0360732 C83.7317693,80.535658 84.1321603,80.4856165 88.4613881,80.4856165 C93.5663734,80.4856165 94.4172043,80.6857826 95.7434995,82.1369867 C96.1188661,82.5373189 110.007429,103.454675 126.623656,128.650581 C143.239883,153.846488 165.962072,188.250034 177.122972,205.139048 L197.392766,235.839522 L198.418768,235.163961 C207.502639,229.259062 217.112023,220.852086 224.719453,212.09482 C240.910264,193.504394 251.345455,170.835585 254.848876,146.665529 C255.874878,139.634696 256,137.557972 256,128.025062 C256,118.492153 255.874878,116.415429 254.848876,109.384595 C247.892082,61.3197135 213.683675,20.9362052 167.288368,5.97379012 C159.105376,3.32158945 150.396872,1.49507389 140.637341,0.394160408 C138.234995,0.143952798 121.693842,-0.131275573 119.616813,0.0688905149 L119.616813,0.0688905149 Z M172.017986,77.4831252 C173.219159,78.0836234 174.195112,79.2345784 174.545455,80.435575 C174.74565,81.0861148 174.795699,94.9976579 174.74565,126.348671 L174.670577,171.336 L166.73783,159.17591 L158.780059,147.01582 L158.780059,114.313685 C158.780059,93.1711423 158.880156,81.2862808 159.030303,80.7108033 C159.430694,79.3096407 160.306549,78.2087272 161.507722,77.5581875 C162.533724,77.0327515 162.909091,76.98271 166.837928,76.98271 C170.541544,76.98271 171.19218,77.0327515 172.017986,77.4831252 Z" fill="#000000"></path></g></svg>,
    "MongoDB": <svg viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg"><circle cx="512" cy="512" r="512" style={{fill:'#13aa52'}}></circle><path d="M648.86 449.44c-32.34-142.73-108.77-189.66-117-207.59-9-12.65-18.12-35.15-18.12-35.15-.15-.38-.39-1.05-.67-1.7-.93 12.65-1.41 17.53-13.37 30.29-18.52 14.48-113.54 94.21-121.27 256.37-7.21 151.24 109.25 241.36 125 252.85l1.79 1.27v-.11c.1.76 5 36 8.44 73.34H526a726.68 726.68 0 0 1 13-78.53l1-.65a204.48 204.48 0 0 0 20.11-16.45l.72-.65c33.48-30.93 93.67-102.47 93.08-216.53a347.07 347.07 0 0 0-5.05-56.76zM512.35 659.12s0-212.12 7-212.08c5.46 0 12.53 273.61 12.53 273.61-9.72-1.17-19.53-45.03-19.53-61.53z" style={{fill:'#fff'}}></path></svg>,
    "Firebase": <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg"><path d="M5.8,24.6l.17-.237L13.99,9.149l.017-.161L10.472,2.348a.656.656,0,0,0-1.227.207Z" style={{fill:'#ffc24a'}}></path><path d="M5.9,24.42l.128-.25L13.965,9.114,10.439,2.448a.6.6,0,0,0-1.133.206Z" style={{fill:'#ffa712'}}></path><path d="M16.584,14.01l2.632-2.7L16.583,6.289a.678.678,0,0,0-1.195,0L13.981,8.971V9.2Z" style={{fill:'#f4bd62'}}></path><path d="M16.537,13.9l2.559-2.62L16.537,6.4a.589.589,0,0,0-1.074-.047L14.049,9.082l-.042.139Z" style={{fill:'#ffa50e'}}></path><polygon points="5.802 24.601 5.879 24.523 6.158 24.41 16.418 14.188 16.548 13.834 13.989 8.956 5.802 24.601" style={{fill:'#f6820c'}}></polygon><path d="M16.912,29.756,26.2,24.577,23.546,8.246A.635.635,0,0,0,22.471,7.9L5.8,24.6l9.233,5.155a1.927,1.927,0,0,0,1.878,0" style={{fill:'#fde068'}}></path><path d="M26.115,24.534,23.483,8.326a.557.557,0,0,0-.967-.353L5.9,24.569l9.131,5.1a1.912,1.912,0,0,0,1.863,0Z" style={{fill:'#fcca3f'}}></path><path d="M16.912,29.6a1.927,1.927,0,0,1-1.878,0L5.876,24.522,5.8,24.6l9.233,5.155a1.927,1.927,0,0,0,1.878,0L26.2,24.577l-.023-.14Z" style={{fill:'#eeab37'}}></path></svg>,
    "HTML5": <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg"><polygon points="5.902 27.201 3.655 2 28.345 2 26.095 27.197 15.985 30 5.902 27.201" style={{fill:'#e44f26'}}></polygon><polygon points="16 27.858 24.17 25.593 26.092 4.061 16 4.061 16 27.858" style={{fill:'#f1662a'}}></polygon><polygon points="16 13.407 11.91 13.407 11.628 10.242 16 10.242 16 7.151 15.989 7.151 8.25 7.151 8.324 7.981 9.083 16.498 16 16.498 16 13.407" style={{fill:'#ebebeb'}}></polygon><polygon points="16 21.434 15.986 21.438 12.544 20.509 12.324 18.044 10.651 18.044 9.221 18.044 9.654 22.896 15.986 24.654 16 24.65 16 21.434" style={{fill:'#ebebeb'}}></polygon><polygon points="15.989 13.407 15.989 16.498 19.795 16.498 19.437 20.507 15.989 21.437 15.989 24.653 22.326 22.896 22.372 22.374 23.098 14.237 23.174 13.407 22.341 13.407 15.989 13.407" style={{fill:'#fff'}}></polygon><polygon points="15.989 7.151 15.989 9.071 15.989 10.235 15.989 10.242 23.445 10.242 23.445 10.242 23.455 10.242 23.517 9.548 23.658 7.981 23.732 7.151 15.989 7.151" style={{fill:'#fff'}}></polygon></svg>,
    "CSS3": <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6 28L4 3H28L26 28L16 31L6 28Z" fill="#1172B8"></path><path d="M26 5H16V29.5L24 27L26 5Z" fill="#33AADD"></path><path d="M19.5 17.5H9.5L9 14L17 11.5H9L8.5 8.5H24L23.5 12L17 14.5H23L22 24L16 26L10 24L9.5 19H12.5L13 21.5L16 22.5L19 21.5L19.5 17.5Z" fill="white"></path></svg>,
    "Git": <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" clipRule="evenodd" d="M13.4142 3.82843C12.6332 3.04738 11.3668 3.04738 10.5858 3.82843L9.91421 4.5L11.482 6.06774C11.6472 6.02356 11.8208 6 12 6C13.1046 6 14 6.89543 14 8C14 8.17916 13.9764 8.35282 13.9323 8.51804L15.982 10.5677C16.1472 10.5236 16.3208 10.5 16.5 10.5C17.6046 10.5 18.5 11.3954 18.5 12.5C18.5 13.6046 17.6046 14.5 16.5 14.5C15.3954 14.5 14.5 13.6046 14.5 12.5C14.5 12.3208 14.5236 12.1472 14.5677 11.982L13 10.4142V15.2676C13.5978 15.6134 14 16.2597 14 17C14 18.1046 13.1046 19 12 19C10.8954 19 10 18.1046 10 17C10 16.2597 10.4022 15.6134 11 15.2676V9.73244C10.4022 9.38663 10 8.74028 10 8C10 7.82084 10.0236 7.64718 10.0677 7.48196L8.5 5.91421L3.82843 10.5858C3.04738 11.3668 3.04738 12.6332 3.82843 13.4142L10.5858 20.1716C11.3668 20.9526 12.6332 20.9526 13.4142 20.1716L20.1716 13.4142C20.9526 12.6332 20.9526 11.3668 20.1716 10.5858L13.4142 3.82843ZM9.17157 2.41421C10.7337 0.852115 13.2663 0.852119 14.8284 2.41422L21.5858 9.17157C23.1479 10.7337 23.1479 13.2663 21.5858 14.8284L14.8284 21.5858C13.2663 23.1479 10.7337 23.1479 9.17157 21.5858L2.41421 14.8284C0.852115 13.2663 0.852119 10.7337 2.41422 9.17157L9.17157 2.41421Z" fill="#000000"></path></svg>,
    "Docker": <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="16" cy="16" r="14" fill="#1794D4"></circle><path d="M18 7H16V9H18V7Z" fill="white"></path><path d="M10 10H12V12H10V10Z" fill="white"></path><path d="M6.00155 16.9414C6.17244 19.8427 7.90027 24 14 24C20.8 24 23.8333 19 24.5 16.5C25.3333 16.5 27.2 16 28 14C27.5 13.5 25.5 13.5 24.5 14C24.5 13.2 24 11.5 23 11C22.3333 11.6667 21.3 13.4 22.5 15C22 16 20.6667 16 20 16H6.9429C6.41342 16 5.97041 16.4128 6.00155 16.9414Z" fill="white"></path><path d="M9 13H7V15H9V13Z" fill="white"></path><path d="M10 13H12V15H10V13Z" fill="white"></path><path d="M15 13H13V15H15V13Z" fill="white"></path><path d="M16 13H18V15H16V13Z" fill="white"></path><path d="M21 13H19V15H21V13Z" fill="white"></path><path d="M15 10H13V12H15V10Z" fill="white"></path><path d="M16 10H18V12H16V10Z" fill="white"></path></svg>
};

export default function Home() {
  const [activeSection, setActiveSection] = useState('home');
  const [typedText, setTypedText] = useState('');

  // Efek animasi mengetik kustom
  useEffect(() => {
    const wordsToType = ["Fasilkom'25", 'AI Enthusiast', 'Cybersecurity Enthusiast', 'Computer Science Student'];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let timeoutId;

    const type = () => {
        const currentWord = wordsToType[wordIndex % wordsToType.length];
        const displayedText = isDeleting
            ? currentWord.substring(0, charIndex--)
            : currentWord.substring(0, charIndex++);

        setTypedText(displayedText);

        let typeSpeed = isDeleting ? 75 : 150;

        if (!isDeleting && displayedText === currentWord) {
            typeSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && displayedText === '') {
            isDeleting = false;
            wordIndex++;
            charIndex = 0;
            typeSpeed = 500;
        }

        timeoutId = setTimeout(type, typeSpeed);
    };

    type();

    return () => clearTimeout(timeoutId);
  }, []);


  // PERBAIKAN BUG: Logika scroll yang lebih akurat
  useEffect(() => {
    const sections = ['home', 'about', 'projects', 'contact'];
    
    const handleScroll = () => {
        const scrollY = window.scrollY;
        const windowHeight = window.innerHeight;
        const docHeight = document.documentElement.scrollHeight;

        // Kasus Khusus: Jika sudah di paling bawah halaman, aktifkan 'contact'
        if (scrollY + windowHeight >= docHeight - 50) { // 50px buffer
            setActiveSection('contact');
            return;
        }

        // Logika Umum: Iterasi dari bawah ke atas
        for (let i = sections.length - 1; i >= 0; i--) {
            const sectionId = sections[i];
            const element = document.getElementById(sectionId);
            if (element) {
                // Aktifkan jika bagian atas section sudah melewati sedikit dari atas layar
                if (scrollY >= element.offsetTop - 150) { // offset 150px
                    setActiveSection(sectionId);
                    break; // Hentikan loop setelah menemukan section yang aktif
                }
            }
        }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Panggil sekali saat load untuk set state awal
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'home', title: 'Home' },
    { id: 'about', title: 'About' },
    { id: 'projects', title: 'Projects' },
    { id: 'contact', title: 'Contact' },
  ];
  
  // Varian animasi
  const sectionVariants = { hidden: { opacity: 0, y: 50 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } } };
  const heroContainerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.2, delayChildren: 0.3 } } };
  const heroItemVariants = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } };
  const gridContainerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } };

  return (
    <>
      <style>{`html { scroll-behavior: smooth; }`}</style>
      <div className="bg-slate-900 text-white font-sans leading-relaxed selection:bg-red-500/80">
        
        <header className="fixed top-0 left-0 right-0 z-50 bg-slate-900/50 backdrop-blur-sm shadow-md shadow-slate-900/20">
          <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
            <a href="#home" className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-red-400">{portfolioData.brandName}</a>
            <ul className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (<li key={link.id}><a href={`#${link.id}`} className={`text-lg font-medium transition-colors duration-300 ${activeSection === link.id ? 'text-red-400' : 'text-slate-300 hover:text-white'}`}>{link.title}</a></li>))}
            </ul>
          </nav>
        </header>

        <main className="container mx-auto px-6">
          <motion.section id="home" className="min-h-screen flex flex-col justify-center items-start pt-24" variants={heroContainerVariants} initial="hidden" animate="visible">
            <motion.h1 variants={heroItemVariants} className="text-5xl md:text-7xl font-extrabold mb-4">
              <span className="block text-slate-300 mb-2">Selamat Datang, Saya</span>
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-red-400">{portfolioData.fullName}</span>
            </motion.h1>
            <motion.div variants={heroItemVariants} className="text-2xl md:text-3xl text-slate-400 max-w-3xl mb-8 h-10 md:h-12">
               <span>{typedText}</span>
               <span className="animate-ping text-slate-400">|</span>
            </motion.div>
            <motion.div variants={heroItemVariants} className="flex items-center space-x-6">
              <a href={`mailto:${portfolioData.contact.email}`} className="px-8 py-3 bg-gradient-to-r from-blue-500 to-red-500 text-white font-bold rounded-full transition-transform duration-300 hover:scale-105 shadow-lg shadow-red-500/20">Hubungi Saya</a>
              <div className="flex items-center space-x-4"><a href={portfolioData.socials.github} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors duration-300"><GithubIcon className="w-8 h-8"/></a><a href={portfolioData.socials.linkedin} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors duration-300"><LinkedinIcon className="w-8 h-8"/></a></div>
            </motion.div>
          </motion.section>

          <motion.section id="about" className="py-24" variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
            <h2 className="text-4xl font-bold text-center mb-12">About Me</h2>
            <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-12 items-center">
              <div className="md:col-span-2 space-y-4 text-slate-300 text-lg"><p>{portfolioData.about.p1}</p><p>{portfolioData.about.p2}</p></div>
              <div className="md:col-span-1 flex justify-center md:justify-end">
                <div className="w-64 h-80 bg-slate-800/80 rounded-lg border-2 border-slate-700 shadow-lg transform transition-transform duration-300 hover:scale-105 overflow-hidden">
                  <img src="/profile-photo.png" alt="Foto Profil Ghulam" className="w-full h-full object-cover"/>
                </div>
              </div>
            </div>

            <div className="mt-20">
              <h3 className="text-3xl font-bold text-center mb-12">My Skills</h3>
              <motion.div className="max-w-4xl mx-auto grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-6" variants={gridContainerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
                  {portfolioData.skills.map(skill => (
                      <motion.div key={skill} className="bg-slate-800/50 border border-slate-700 rounded-lg py-5 px-4 flex flex-col justify-center items-center text-center hover:-translate-y-2 hover:border-blue-400/50 transition-all duration-300 group" variants={heroItemVariants}>
                          <div className="h-16 w-16 text-slate-300 group-hover:text-white transition-colors duration-300 group-hover:scale-110">
                              {skillIcons[skill] || null}
                          </div>
                          <p className="font-semibold text-sm text-slate-300 mt-4">{skill}</p>
                      </motion.div>
                  ))}
              </motion.div>
            </div>
          </motion.section>
          
          <motion.section id="projects" className="py-24" variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
            <h2 className="text-4xl font-bold text-center mb-12">Projects</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
              {portfolioData.projects.map((project, index) => (
                <motion.a href={project.link} key={index} target="_blank" rel="noopener noreferrer" className="group block" variants={heroItemVariants}>
                  <div className="relative bg-slate-800/50 border border-slate-700 rounded-lg p-6 h-64 transition-all duration-300 group-hover:border-red-400/50 group-hover:shadow-2xl group-hover:shadow-red-900/30 overflow-hidden">
                    <img src={project.image} alt={project.title} className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0" />
                    <div className="relative z-10 bg-slate-800/70 backdrop-blur-sm p-4 rounded-md group-hover:bg-transparent group-hover:backdrop-blur-none transition-all duration-500">
                        <div className="transition-all duration-500 group-hover:scale-110 group-hover:text-shadow-lg">
                            <h3 className="text-xl font-bold mb-2 text-slate-100 group-hover:text-red-400 transition-colors duration-300">{project.title}</h3>
                        </div>
                        <p className="text-slate-400 mb-4 transition-opacity duration-300 group-hover:opacity-0">{project.description}</p>
                        <div className="flex flex-wrap gap-2 transition-opacity duration-300 group-hover:opacity-0">
                          {project.tags.map(tag => (<span key={tag} className="text-xs font-semibold bg-slate-700 text-slate-300 px-2 py-1 rounded">{tag}</span>))}
                        </div>
                    </div>
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.section>

          <motion.section id="contact" className="py-24 text-center" variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
            <h2 className="text-4xl font-bold mb-4">Contact</h2>
            <p className="text-slate-400 max-w-xl mx-auto mb-8">Feel free to message me.</p>
            <a href={`mailto:${portfolioData.contact.email}`} className="inline-flex items-center gap-3 text-2xl font-bold text-slate-200 hover:text-red-400 transition-colors duration-300 group"><MailIcon className="w-8 h-8 text-slate-400 group-hover:text-red-400 transition-colors duration-300"/><span>{portfolioData.contact.email}</span></a>
          </motion.section>
        </main>

        <footer className="py-8 border-t border-slate-800">
          <div className="container mx-auto px-6 text-center text-slate-500">
            <p>&copy; {new Date().getFullYear()} {portfolioData.fullName}.</p>
          </div>
        </footer>
      </div>
    </>
  );
}