plugins {
    alias(libs.plugins.portfolio.kmpLibrary)
}

kotlin {
    js {
        outputModuleName = "sharedLogic"
        binaries.library()
        generateTypeScriptDefinitions()
        compilerOptions {
            optIn.add("kotlin.js.ExperimentalJsExport")
        }
    }
    sourceSets {
        commonMain.dependencies {
            api(projects.core.domain)
            api(projects.feature.portfolio.domain)
        }
    }
}
