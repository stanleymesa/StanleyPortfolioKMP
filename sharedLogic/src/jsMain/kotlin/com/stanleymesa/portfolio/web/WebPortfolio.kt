package com.stanleymesa.portfolio.web

import com.stanleymesa.portfolio.feature.portfolio.domain.CurrentWork
import com.stanleymesa.portfolio.feature.portfolio.domain.Fact
import com.stanleymesa.portfolio.feature.portfolio.domain.Image
import com.stanleymesa.portfolio.feature.portfolio.domain.Job
import com.stanleymesa.portfolio.feature.portfolio.domain.Link
import com.stanleymesa.portfolio.feature.portfolio.domain.MainProject
import com.stanleymesa.portfolio.feature.portfolio.domain.NameTile
import com.stanleymesa.portfolio.feature.portfolio.domain.Platform
import com.stanleymesa.portfolio.feature.portfolio.domain.Portfolio
import com.stanleymesa.portfolio.feature.portfolio.domain.Profile
import com.stanleymesa.portfolio.feature.portfolio.domain.Project
import com.stanleymesa.portfolio.feature.portfolio.domain.Rescue
import com.stanleymesa.portfolio.feature.portfolio.domain.Screen
import com.stanleymesa.portfolio.feature.portfolio.domain.Skill
import com.stanleymesa.portfolio.feature.portfolio.domain.Step
import com.stanleymesa.portfolio.feature.portfolio.domain.nameTiles

/** [Portfolio] with the arrays that JavaScript knows. */
@JsExport
class WebPortfolio internal constructor(portfolio: Portfolio) {
    val profile = WebProfile(portfolio.profile)
    val mainProject = WebMainProject(portfolio.mainProject)
    val currentWork = WebCurrentWork(portfolio.currentWork)
    val rescue = WebRescue(portfolio.rescue)
    val projects: Array<WebProject> = portfolio.projects.mapToArray(::WebProject)
    val skills: Array<WebSkill> = portfolio.skills.mapToArray(::WebSkill)
    val journey: Array<WebJob> = portfolio.journey.mapToArray(::WebJob)
}

@JsExport
class WebProfile internal constructor(profile: Profile) {
    val name: String = "${profile.firstName} ${profile.lastName}"
    val nameTiles: Array<WebNameTile> = profile.nameTiles().mapToArray(::WebNameTile)
    val country: String = profile.country
    val intro: String = profile.intro
    val skillsIntro: String = profile.skillsIntro
    val certificates: String = profile.certificates
    val portrait = WebImage(profile.portrait)
    val email: String = profile.email
    val githubUrl: String = profile.githubUrl
    val linkedInUrl: String = profile.linkedInUrl
    val resumeUrl: String = profile.resumeUrl
}

@JsExport
class WebNameTile internal constructor(tile: NameTile) {
    val letter: String = tile.letter.toString()
    val row: Int = tile.row
    val column: Int = tile.column
}

@JsExport
class WebImage internal constructor(image: Image) {
    val name: String = image.name
    val description: String = image.description
}

@JsExport
class WebLink internal constructor(link: Link) {
    val label: String = link.label
    val url: String = link.url
}

@JsExport
class WebMainProject internal constructor(project: MainProject) {
    val label: String = project.label
    val name: String = project.name
    val text: String = project.text
    val screens: Array<WebScreen> = project.screens.mapToArray(::WebScreen)
    val screensNote: String = project.screensNote
    val coreText: String = project.coreText
    val platforms: Array<WebPlatform> = project.platforms.mapToArray(::WebPlatform)
    val stack: String = project.stack
}

@JsExport
class WebScreen internal constructor(screen: Screen) {
    val label: String = screen.label
    val text: String = screen.text
    val desktop = WebImage(screen.desktop)
    val phone = WebImage(screen.phone)
}

@JsExport
class WebPlatform internal constructor(platform: Platform) {
    val name: String = platform.name
    val text: String = platform.text
}

@JsExport
class WebCurrentWork internal constructor(work: CurrentWork) {
    val label: String = work.label
    val name: String = work.name
    val text: String = work.text
    val steps: Array<WebStep> = work.steps.mapToArray(::WebStep)
    val stepsNote: String = work.stepsNote
}

@JsExport
class WebStep internal constructor(step: Step) {
    val label: String = step.label
    val text: String = step.text
    val image = WebImage(step.image)
}

@JsExport
class WebRescue internal constructor(rescue: Rescue) {
    val title: String = rescue.title
    val text: String = rescue.text
    val before = WebFact(rescue.before)
    val after = WebFact(rescue.after)
    val facts: Array<WebFact> = rescue.facts.mapToArray(::WebFact)
}

@JsExport
class WebFact internal constructor(fact: Fact) {
    val value: String = fact.value
    val text: String = fact.text
}

@JsExport
class WebProject internal constructor(project: Project) {
    val name: String = project.name
    val image: String = project.image
    val text: String = project.text
    val tech: String = project.tech
    val links: Array<WebLink> = project.links.mapToArray(::WebLink)
}

@JsExport
class WebSkill internal constructor(skill: Skill) {
    val name: String = skill.name
    val text: String = skill.text
    val tech: String = skill.tech
}

@JsExport
class WebJob internal constructor(job: Job) {
    val year: String = job.year
    val role: String = job.role
    val place: String = job.place
    val text: String = job.text
}

private inline fun <T, reified R> List<T>.mapToArray(transform: (T) -> R): Array<R> = map(transform).toTypedArray()
