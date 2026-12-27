plugins {
    `kotlin-dsl`
}

group = "com.stanleymesa.portfolio.buildlogic"

dependencies {
    compileOnly(libs.kotlin.gradlePlugin)
}

gradlePlugin {
    plugins {
        register("kmpLibrary") {
            id = "portfolio.kmp.library"
            implementationClass = "KmpLibraryConventionPlugin"
        }
    }
}
