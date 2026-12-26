package com.stanleymesa.portfolio.core.domain.shape

import kotlin.math.PI
import kotlin.math.abs
import kotlin.math.cos
import kotlin.math.pow
import kotlin.math.sin

/** A place in a box, in percent of its width and its height. */
data class ShapePoint(val x: Double, val y: Double)

/**
 * An outline that can turn into any other [MorphShape]. All of them have [POINT_COUNT] points, start at the
 * top and run clockwise, so every point has a partner to move to.
 */
class MorphShape internal constructor(val points: List<ShapePoint>) {

    companion object {
        const val POINT_COUNT = 180

        val Circle = polar { CENTER }
        val Square = squircle(exponent = 6)
        val Cookie = lobes(count = 12, depth = 3.0)
        val Flower = lobes(count = 6, depth = 6.0)
        val Clover = lobes(count = 4, depth = 7.5)
        val Leaf = lobes(count = 4, depth = 8.0, phase = PI)
        val Burst = lobes(count = 8, depth = 4.5)
        val Jagged = jagged(count = 12, depth = 19.0)

        /**
         * A rectangle that is [ratio] times as wide as it is high. [corner] is the radius of its corners, in
         * percent of the width.
         */
        fun roundedRectangle(corner: Double, ratio: Double): MorphShape {
            val cornerY = corner * ratio
            val perCorner = POINT_COUNT / 4
            return MorphShape(
                List(POINT_COUNT) { index ->
                    val quarter = index / perCorner
                    val angle = (quarter + (index % perCorner) / (perCorner - 1.0)) * PI / 2
                    val centerX = if (quarter < 2) 100 - corner else corner
                    val centerY = if (quarter == 0 || quarter == 3) cornerY else 100 - cornerY
                    ShapePoint(centerX + corner * sin(angle), centerY - cornerY * cos(angle))
                }
            )
        }

        private const val CENTER = 50.0

        private fun polar(radius: (angle: Double) -> Double) = MorphShape(
            List(POINT_COUNT) { index ->
                val angle = index * 2 * PI / POINT_COUNT
                ShapePoint(CENTER + radius(angle) * sin(angle), CENTER - radius(angle) * cos(angle))
            }
        )

        private fun lobes(count: Int, depth: Double, phase: Double = 0.0) =
            polar { angle -> CENTER - depth + depth * cos(count * angle + phase) }

        private fun squircle(exponent: Int) = polar { angle ->
            CENTER / (abs(sin(angle)).pow(exponent) + abs(cos(angle)).pow(exponent)).pow(1.0 / exponent)
        }

        private fun jagged(count: Int, depth: Double) = polar { angle ->
            val part = (angle * count / (2 * PI)) % 1
            CENTER - depth * abs(2 * part - 1)
        }
    }
}
