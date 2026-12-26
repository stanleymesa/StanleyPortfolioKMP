package com.stanleymesa.portfolio.web

import com.stanleymesa.portfolio.core.domain.shape.MorphShape
import com.stanleymesa.portfolio.core.domain.shape.ShapeMotion
import kotlin.math.round

/** Every shape is a value for the CSS property clip-path. CSS can morph each of them into any other. */
@JsExport
class ShapeApi internal constructor() {
    private val paths = mutableMapOf<MorphShape, String>()

    val beatMillis: Int = ShapeMotion.BEAT_MILLIS
    val circle: String = MorphShape.Circle.toClipPath()
    val square: String = MorphShape.Square.toClipPath()
    val cookie: String = MorphShape.Cookie.toClipPath()
    val clover: String = MorphShape.Clover.toClipPath()
    val flower: String = MorphShape.Flower.toClipPath()
    val burst: String = MorphShape.Burst.toClipPath()
    val jagged: String = MorphShape.Jagged.toClipPath()

    /** See [MorphShape.roundedRectangle]. */
    fun roundedRectangle(corner: Double, ratio: Double): String =
        MorphShape.roundedRectangle(corner, ratio).toClipPath()

    /** See [ShapeMotion.shapeAt]. */
    fun shapeAt(index: Int, beat: Int, pokes: Int, every: Int): String =
        pathOf(ShapeMotion.shapeAt(index, beat, pokes, every))

    /** See [ShapeMotion.portraitAt]. */
    fun portraitAt(beat: Int, pokes: Int): String = pathOf(ShapeMotion.portraitAt(beat, pokes))

    /** See [ShapeMotion.cardAt]. */
    fun cardAt(index: Int, beat: Int): String = pathOf(ShapeMotion.cardAt(index, beat))

    private fun pathOf(shape: MorphShape) = paths.getOrPut(shape) { shape.toClipPath() }
}

private fun MorphShape.toClipPath() =
    points.joinToString(",", "polygon(", ")") { "${it.x.toCssPercent()} ${it.y.toCssPercent()}" }

private fun Double.toCssPercent() = "${round(this * 10) / 10}%"
