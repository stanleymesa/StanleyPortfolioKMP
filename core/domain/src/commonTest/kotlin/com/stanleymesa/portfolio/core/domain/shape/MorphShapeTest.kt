package com.stanleymesa.portfolio.core.domain.shape

import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertTrue

class MorphShapeTest {
    private val shapes = with(MorphShape) {
        listOf(
            Circle, Square, Cookie, Flower, Clover, Leaf, Burst, Jagged,
            roundedRectangle(corner = 3.0, ratio = 1.6), roundedRectangle(corner = 14.0, ratio = 0.47)
        )
    }

    @Test
    fun everyShapeCanTurnIntoEveryOther() {
        shapes.forEach { assertEquals(MorphShape.POINT_COUNT, it.points.size) }
    }

    @Test
    fun noShapeLeavesItsBox() {
        val box = -0.001..100.001
        shapes.flatMap { it.points }.forEach { assertTrue(it.x in box && it.y in box, "$it is outside") }
    }

    @Test
    fun aRoundedRectangleReachesAllSides() {
        val points = MorphShape.roundedRectangle(corner = 3.0, ratio = 1.6).points
        assertEquals(0.0, points.minOf { it.x }, 0.001)
        assertEquals(100.0, points.maxOf { it.x }, 0.001)
        assertEquals(0.0, points.minOf { it.y }, 0.001)
        assertEquals(100.0, points.maxOf { it.y }, 0.001)
    }
}
