package com.stanleymesa.portfolio.core.domain.shape

import kotlin.test.Test
import kotlin.test.assertNotSame
import kotlin.test.assertSame
import kotlin.test.assertTrue

class ShapeMotionTest {
    @Test
    fun onlySomeLettersChangeOnEachBeat() {
        for (beat in 0..40) {
            val changed = (0 until 11).count { ShapeMotion.shapeAt(it, beat) !== ShapeMotion.shapeAt(it, beat + 1) }
            assertTrue(changed in 1..5, "$changed letters change after beat $beat")
        }
    }

    @Test
    fun aShapeStaysForAsManyBeatsAsAsked() {
        val first = ShapeMotion.shapeAt(index = 0, beat = 0, every = 5)
        assertSame(first, ShapeMotion.shapeAt(index = 0, beat = 4, every = 5))
        assertNotSame(first, ShapeMotion.shapeAt(index = 0, beat = 5, every = 5))
    }

    @Test
    fun aPokeChangesTheShapeAtOnce() {
        assertNotSame(ShapeMotion.shapeAt(index = 3, beat = 7), ShapeMotion.shapeAt(index = 3, beat = 7, pokes = 1))
        assertNotSame(ShapeMotion.portraitAt(beat = 7), ShapeMotion.portraitAt(beat = 7, pokes = 1))
    }
}
