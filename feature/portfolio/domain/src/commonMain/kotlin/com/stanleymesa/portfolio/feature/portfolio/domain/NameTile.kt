package com.stanleymesa.portfolio.feature.portfolio.domain

/** One letter of the big name at the top. [row] and [column] start at 1. */
data class NameTile(val letter: Char, val row: Int, val column: Int)

/** Each name gets its own row. */
fun Profile.nameTiles(): List<NameTile> = listOf(firstName, lastName).flatMapIndexed { row, name ->
    name.uppercase().mapIndexed { column, letter -> NameTile(letter, row + 1, column + 1) }
}
