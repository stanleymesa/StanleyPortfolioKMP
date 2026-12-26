package com.stanleymesa.portfolio.feature.portfolio.domain

import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertTrue

class StanleyPortfolioTest {
    @Test
    fun theNameFillsTwoRows() {
        val tiles = stanleyPortfolio.profile.nameTiles()
        assertEquals("STANLEY", tiles.filter { it.row == 1 }.joinToString("") { it.letter.toString() })
        assertEquals("MESA", tiles.filter { it.row == 2 }.joinToString("") { it.letter.toString() })
        assertEquals(listOf(1, 2, 3, 4), tiles.filter { it.row == 2 }.map { it.column })
    }

    @Test
    fun theJourneyStartsWithTheNewestJob() {
        val years = stanleyPortfolio.journey.map { it.year.toInt() }
        assertEquals(years.sortedDescending(), years)
    }

    @Test
    fun everyLinkIsSecure() {
        val profile = stanleyPortfolio.profile
        val urls = stanleyPortfolio.projects.flatMap { it.links }.map { it.url } + profile.githubUrl + profile.linkedInUrl
        urls.forEach { assertTrue(it.startsWith("https://"), it) }
    }

    @Test
    fun noTextNamesTheOldFramework() {
        assertTrue("flutter" !in stanleyPortfolio.toString().lowercase())
    }
}
