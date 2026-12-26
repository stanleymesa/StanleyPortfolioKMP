package com.stanleymesa.portfolio.feature.portfolio.domain

private const val KOTLIN_COMPOSE = "Kotlin, Jetpack Compose"

private fun playStore(id: String) =
    Link("Google Play", "https://play.google.com/store/apps/details?id=$id&hl=en")

/** The texts of the site. Change them here. */
val stanleyPortfolio = Portfolio(
    profile = Profile(
        firstName = "Stanley",
        lastName = "Mesa",
        country = "Indonesia",
        intro = "I build Android, web and Kotlin Multiplatform apps from Indonesia, " +
            "for clinics, schools, shops and soap makers.",
        skillsIntro = "I turn old apps into fast, stable ones and build new ones from scratch. " +
            "I care about clean, reusable code and about apps that people enjoy using.",
        certificates = "Associate Android Developer by Google, 2022, " +
            "and Android Developer Expert by Dicoding Indonesia, 2021.",
        portrait = Image("portrait", "Stanley Mesa in a black blazer and a light blue shirt"),
        email = "stanleymesa2001@gmail.com",
        githubUrl = "https://github.com/stanleymesa",
        linkedInUrl = "https://www.linkedin.com/in/stanleymesaariel/",
        resumeUrl = "/assets/files/stanley_resume_v1.0.14.pdf"
    ),
    mainProject = MainProject(
        label = "Main project, 2026",
        name = "Ineke Cake",
        text = "An app that runs a cake shop from the inside. Orders come in through WhatsApp, an admin confirms " +
            "them, and the owner sees what was sold and who still has to pay. " +
            "It also handles staff shifts and attendance.",
        screens = listOf(
            Screen(
                label = "Sales report",
                text = "Sales are drawn as cakes. The taller the cake, the better the week, " +
                    "and the best week gets the candle.",
                desktop = Image("ineke-report-desktop", "Sales report on the web, with a bar chart made of cakes"),
                phone = Image("ineke-report-phone", "The same sales report on a phone")
            ),
            Screen(
                label = "WhatsApp chats",
                text = "The list shows which customers still wait for a reply, and for how long.",
                desktop = Image(
                    "ineke-chat-desktop",
                    "List of customer chats on the web, with who still needs a reply"
                ),
                phone = Image("ineke-chat-phone", "The same chat list on a phone")
            ),
            Screen(
                label = "Orders to confirm",
                text = "Each WhatsApp order becomes a card that an admin checks, edits and confirms.",
                desktop = Image("ineke-orders-desktop", "Orders waiting for confirmation on the web"),
                phone = Image("ineke-orders-phone", "An order waiting for confirmation on a phone")
            )
        ),
        screensNote = "The names and amounts on these screens are samples.",
        coreText = "Login, orders, sales reports, attendance rules and even the Excel export are written once. " +
            "Each platform only adds its own interface.",
        platforms = listOf(
            Platform("Android", "Compose Multiplatform with Material 3 Expressive"),
            Platform("Web", "React and TypeScript on Kotlin compiled to JavaScript"),
            Platform("iOS, coming later", "SwiftUI on the same shared Kotlin")
        ),
        stack = "Also in the stack: Koin, Ktor, Firebase Auth, Firestore and a Cloudflare Worker for WhatsApp. " +
            "This is a private app for the shop's staff."
    ),
    currentWork = CurrentWork(
        label = "My current job at Noak, since 2025",
        name = "Noak Clinic",
        text = "A tablet app that carries a clinic visit from the waiting room to the receipt. " +
            "I build the screens that doctors and front desk staff work in.",
        steps = listOf(
            Step(
                label = "Queue",
                text = "The home screen shows who is waiting, which doctors are in, and who is ready to pay.",
                image = Image("noak-queue", "Clinic home screen with available doctors, queues and checkouts")
            ),
            Step(
                label = "Consultation",
                text = "Allergies stay in view while the doctor writes notes and picks a diagnosis.",
                image = Image(
                    "noak-consultation",
                    "Consultation screen with patient details, allergies and visit notes"
                )
            ),
            Step(
                label = "Prescription",
                text = "A doctor can copy medication from an earlier visit instead of typing it again.",
                image = Image("noak-prescription", "Prescription screen with past and current medication")
            ),
            Step(
                label = "Payment",
                text = "Checkout goes from handing out medication to payment, " +
                    "and shows what is still unpaid from earlier visits.",
                image = Image("noak-payment", "Checkout screen with the bill summary and payment details")
            )
        ),
        stepsNote = "The people on these screens are samples."
    ),
    rescue = Rescue(
        title = "From crashing to calm",
        text = "A school exam app with over 100,000 users ran without a crash 80% of the time. I moved it to " +
            "Jetpack Compose, Clean Architecture and separate modules, and brought that to 99.9%.",
        before = Fact("80%", "crash-free, before"),
        after = Fact("99.9%", "crash-free, after"),
        facts = listOf(
            Fact("1,300+", "schools on a QR attendance system"),
            Fact("10,000+", "check-ins on it every day"),
            Fact("10,000+", "people make soap with Soapmate"),
            Fact("6", "products use my component library")
        )
    ),
    projects = listOf(
        Project(
            name = "Soapmate",
            image = "soapmate-app",
            text = "Calculates soap recipes, and lets people save and share them.",
            tech = "Android in Kotlin, plus a web app",
            links = listOf(
                Link("Google Play", "https://play.google.com/store/search?q=soapmate&c=apps&hl=en"),
                Link("Web app", "https://soapmate.id/")
            )
        ),
        Project(
            name = "MooMooBee",
            image = "moomoobee-app",
            text = "Cashier app of a fashion store, with stock and users on the web.",
            tech = "Android in Kotlin, plus a web app"
        ),
        Project(
            name = "Portal Sekolah Exam",
            image = "portal-exam",
            text = "A safe exam app for students that detects cheating.",
            tech = KOTLIN_COMPOSE
        ),
        Project(
            name = "Portal Kerja HRMS",
            image = "hrms",
            text = "Attendance, shift requests and leave for employees.",
            tech = KOTLIN_COMPOSE,
            links = listOf(playStore("com.noblesoftware.hrms"))
        ),
        Project(
            name = "Cinebox",
            image = "cinebox",
            text = "Films in cinemas now, films coming soon, and the details of each.",
            tech = "Kotlin, XML",
            links = listOf(playStore("com.stanleymesa.cinebox"))
        ),
        Project(
            name = "Portal Kampus",
            image = "portal-kampus",
            text = "Schedules, class choices and transcripts for university students.",
            tech = KOTLIN_COMPOSE,
            links = listOf(playStore("com.noblesoftware.portalkampus"))
        ),
        Project(
            name = "Portal Kampus LMS",
            image = "portal-lms",
            text = "Courses, materials and assignments for online learning.",
            tech = KOTLIN_COMPOSE
        ),
        Project(
            name = "Portal Sekolah",
            image = "portal-sekolah",
            text = "Schedules, exams and school activities in one student app.",
            tech = "Kotlin, XML, Dagger",
            links = listOf(playStore("com.diaalfabet.dia"))
        )
    ),
    skills = listOf(
        Skill(
            name = "Android native",
            text = "Smooth interfaces in Jetpack Compose, with Clean Architecture and modules " +
                "that keep a growing app easy to change.",
            tech = "Kotlin, Java, Jetpack Compose, Dagger Hilt"
        ),
        Skill(
            name = "Kotlin Multiplatform",
            text = "The rules of the app live in shared Kotlin. " +
                "Android and the web each get an interface that feels at home there.",
            tech = "Compose Multiplatform, Koin, Ktor"
        ),
        Skill(
            name = "Web apps",
            text = "Fast pages that share their logic with the mobile app, so both always follow the same rules.",
            tech = "React, TypeScript, Kotlin/JS"
        )
    ),
    journey = listOf(
        Job(
            year = "2025",
            role = "Android Engineer II",
            place = "Noak, Singapore, remote. Since October 2025",
            text = "Building Noak Clinic, the tablet app that clinics use for queues, consultations, " +
                "prescriptions and payment."
        ),
        Job(
            year = "2023",
            role = "Android Developer",
            place = "Visi Prima Nusantara, Jakarta. April 2023 to October 2025",
            text = "Rebuilt a school exam app, built a QR attendance system with Google Maps, " +
                "and worked on six new Android apps, all delivered on time."
        ),
        Job(
            year = "2023",
            role = "Freelance Android Developer",
            place = "Remote. Since March 2023",
            text = "Designed and built Soapmate for Android and web, rated 5 stars on Google Play, " +
                "and the cashier and admin apps of MooMooBee."
        ),
        Job(
            year = "2022",
            role = "Mobile Developer Intern",
            place = "Citiasia Inc. August to December 2022",
            text = "A five-month internship."
        ),
        Job(
            year = "2022",
            role = "Android Development Cohort",
            place = "Bangkit Academy by Google, GoTo and Traveloka. February to August 2022",
            text = "Led a team that built an e-commerce app in three weeks. " +
                "The project reached the top 50 of more than 400 teams."
        ),
        Job(
            year = "2019",
            role = "Bachelor of Computer Science",
            place = "Dian Nuswantoro University. 2019 to 2023",
            text = "Graduated with a GPA of 3.95 out of 4.0."
        )
    )
)
