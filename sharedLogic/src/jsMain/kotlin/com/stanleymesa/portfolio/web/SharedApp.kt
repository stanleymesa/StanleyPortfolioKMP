package com.stanleymesa.portfolio.web

import com.stanleymesa.portfolio.feature.portfolio.domain.stanleyPortfolio

/** The shared Kotlin logic as the React app sees it. */
@JsExport
class SharedApp {
    val portfolio = WebPortfolio(stanleyPortfolio)
    val shapes = ShapeApi()
}
