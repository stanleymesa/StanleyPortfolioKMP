package com.stanleymesa.portfolio.feature.portfolio.domain

/** Everything the site says. An image is the name of a file, without its folder and ending. */
data class Portfolio(
    val profile: Profile,
    val mainProject: MainProject,
    val currentWork: CurrentWork,
    val rescue: Rescue,
    val projects: List<Project>,
    val skills: List<Skill>,
    val journey: List<Job>
)

data class Profile(
    val firstName: String,
    val lastName: String,
    val country: String,
    val intro: String,
    val skillsIntro: String,
    val certificates: String,
    val portrait: Image,
    val email: String,
    val githubUrl: String,
    val linkedInUrl: String,
    val resumeUrl: String
)

/** [description] is for people who cannot see the image. */
data class Image(val name: String, val description: String)

data class Link(val label: String, val url: String)

data class MainProject(
    val label: String,
    val name: String,
    val text: String,
    val screens: List<Screen>,
    val screensNote: String,
    val coreText: String,
    val platforms: List<Platform>,
    val stack: String
)

/** The same page of an app on the web and on a phone. */
data class Screen(val label: String, val text: String, val desktop: Image, val phone: Image)

data class Platform(val name: String, val text: String)

/** The app of the current job. The [steps] are screens in the order people use them. */
data class CurrentWork(
    val label: String,
    val name: String,
    val text: String,
    val steps: List<Step>,
    val stepsNote: String
)

data class Step(val label: String, val text: String, val image: Image)

/** An app that got a lot more stable. */
data class Rescue(
    val title: String,
    val text: String,
    val before: Fact,
    val after: Fact,
    val facts: List<Fact>
)

data class Fact(val value: String, val text: String)

data class Project(
    val name: String,
    val image: String,
    val text: String,
    val tech: String,
    val links: List<Link> = emptyList()
)

data class Skill(val name: String, val text: String, val tech: String)

data class Job(val year: String, val role: String, val place: String, val text: String)
