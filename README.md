# Stanley Mesa, portfolio

The site at https://stanley.soapmate.id, built with Kotlin Multiplatform and TypeScript. It has the same
structure as InekeCakeKMP, the main project it shows.

| Platform | UI | Logic |
| --- | --- | --- |
| Web | React and TypeScript, in `webApp` | shared Kotlin, compiled to JavaScript |

## Modules

```
core/domain                 The shapes, and when each of them changes. Pure Kotlin
feature/portfolio/domain    The texts, projects and jobs. Pure Kotlin
sharedLogic                 Joins the modules, and exposes them to React with TypeScript definitions
webApp                      React app
build-logic                 Gradle convention plugin, so each module's build file stays short
```

## Change the content

- Texts, projects and jobs are in `StanleyPortfolio.kt`, in `feature/portfolio/domain`.
- Images are in `webApp/src/images`. The Kotlin texts name them without `.webp`.
- The resume is in `webApp/public/assets/files`. After you add a new version, change `resumeUrl`.

## Run

You need JDK 21 and Node.js 22.22.2 or newer.

```shell
npm run build:shared
npm install
npm run start    # then open http://localhost:8080
```

`npm run build` writes the finished site to `webApp/dist`. Any host for static files can serve it.

## Test

```shell
./gradlew jvmTest   # Kotlin
npm test            # React app. Run `npm run build:shared` and `npm install` first
```

## Motion

Every shape is a CSS polygon with 180 points, so a plain CSS transition morphs one into any other. The button at
the top pauses everything, and the page stands still by itself for people who asked their device for less motion.

`webApp/public/flutter_service_worker.js` removes the old site from the browsers of returning visitors. Keep it.
