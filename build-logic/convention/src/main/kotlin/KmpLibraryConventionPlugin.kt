import org.gradle.api.Plugin
import org.gradle.api.Project
import org.gradle.api.artifacts.VersionCatalogsExtension
import org.gradle.kotlin.dsl.configure
import org.gradle.kotlin.dsl.getByType
import org.jetbrains.kotlin.gradle.dsl.KotlinMultiplatformExtension

/** Logic without UI. Runs on the web, and on the JVM so that its tests are fast. */
class KmpLibraryConventionPlugin : Plugin<Project> {
    override fun apply(target: Project) = with(target) {
        pluginManager.apply("org.jetbrains.kotlin.multiplatform")
        val catalog = extensions.getByType<VersionCatalogsExtension>().named("libs")

        extensions.configure<KotlinMultiplatformExtension> {
            jvm()
            js {
                browser()
                compilerOptions {
                    this.target.set("es2015")
                }
            }
            sourceSets.commonTest.dependencies {
                implementation(catalog.findLibrary("kotlin-test").get())
            }
        }
    }
}
