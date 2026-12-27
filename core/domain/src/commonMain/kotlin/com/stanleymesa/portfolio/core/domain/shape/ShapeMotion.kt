package com.stanleymesa.portfolio.core.domain.shape

/** Decides which shape everything on the page has at each beat. */
object ShapeMotion {
    /** Milliseconds between two beats. */
    const val BEAT_MILLIS = 1300

    private val cycle = with(MorphShape) { listOf(Square, Circle, Cookie, Clover, Flower, Leaf, Burst) }
    private val portraits = with(MorphShape) { listOf(Cookie, Square, Flower, Circle) }
    private val cards = with(MorphShape) { listOf(Cookie, Clover, Circle, Flower, Burst, Square, Leaf, Cookie) }

    /**
     * The shape of item [index] of a group. It changes every [every] beats, but never together with all its
     * neighbours. Each of the [pokes] moves it one shape further.
     */
    fun shapeAt(index: Int, beat: Int, pokes: Int = 0, every: Int = 4): MorphShape =
        cycle[(index * 3 + (beat + index * 3) / every + pokes) % cycle.size]

    /** The photo only gets shapes that leave the face free. */
    fun portraitAt(beat: Int, pokes: Int = 0): MorphShape = portraits[(beat / 4 + pokes) % portraits.size]

    /** Slower than the rest, because people look at the screenshot inside. */
    fun cardAt(index: Int, beat: Int): MorphShape = cards[(index + (beat + index * 2) / 8) % cards.size]
}
