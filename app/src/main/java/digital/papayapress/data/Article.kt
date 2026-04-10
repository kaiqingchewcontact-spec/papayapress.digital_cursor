package digital.papayapress.data

data class Article(
    val id: String,
    val title: String,
    val subtitle: String,
    val category: String,
    val readMinutes: Int,
    val body: String,
)

object SampleArticles {
    val items: List<Article> = listOf(
        Article(
            id = "1",
            title = "Editorial: Stories that travel",
            subtitle = "Why independent publishing still matters in a feed-first world.",
            category = "Editorial",
            readMinutes = 4,
            body = """
                Papaya Press is built around one idea: readers deserve calm, considered writing—not just the loudest headline.

                In this space we feature long-form essays, interviews, and field notes from contributors who care about craft. Save articles for offline reading, share excerpts, and explore by topic when you are ready to go deeper.

                This preview build uses sample content so you can review layout, navigation, and typography before we wire up your live CMS or feed.
            """.trimIndent(),
        ),
        Article(
            id = "2",
            title = "Design notes: Material you, our way",
            subtitle = "Warm palettes, readable type, and motion that stays out of the way.",
            category = "Design",
            readMinutes = 3,
            body = """
                We tuned color, spacing, and motion for comfortable reading on phones of every size. Large titles and generous line height keep long pieces approachable; compact toolbars keep chrome minimal.

                When you connect your brand guidelines, we can swap the seed color and type scale without rewriting screens—Compose makes that refresh straightforward.
            """.trimIndent(),
        ),
        Article(
            id = "3",
            title = "Field report: Local voices",
            subtitle = "How community correspondents shape our weekend edition.",
            category = "Culture",
            readMinutes = 6,
            body = """
                Our weekend edition blends national reporting with neighborhood stories. Correspondents file short audio and photo sets; editors stitch them into a cohesive package you can browse in minutes.

                The next milestone is a proper media pipeline—images, captions, and optional audio clips inline with the story body.
            """.trimIndent(),
        ),
    )

    fun byId(id: String): Article? = items.find { it.id == id }
}
